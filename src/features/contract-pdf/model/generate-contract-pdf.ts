import { isTauri } from '@/shared/lib/platform'
import { buildContractDocument } from './build-document'
import {
  chooseSaveDirectory,
  savePdfBytesToDirectory,
  useSaveDirectory,
} from './desktop-save'
import type { ContractPdfData } from './types'

interface PdfDocumentInstance {
  download: (filename: string) => void
  getBuffer: (callback: (buffer: Uint8Array) => void) => void
}

interface PdfMakeLike {
  vfs?: Record<string, string>
  createPdf: (docDefinition: ReturnType<typeof buildContractDocument>) => PdfDocumentInstance
}

interface VfsFontsModule {
  default?: VfsFontsModule | Record<string, string>
  pdfMake?: { vfs?: Record<string, string> }
  vfs?: Record<string, string>
}

export interface GeneratePdfResult {
  filename: string
  savedPath?: string
}

function extractVfs(mod: VfsFontsModule): Record<string, string> {
  const root = (mod.default ?? mod) as VfsFontsModule
  return (root.pdfMake?.vfs ?? root.vfs ?? root) as Record<string, string>
}

function sanitizeFilenamePart(value: string): string {
  return value.trim().replace(/[\\/:*?"<>|]+/g, '_') || 'document'
}

function getPdfBuffer(doc: PdfDocumentInstance): Promise<Uint8Array> {
  return new Promise((resolve) => {
    doc.getBuffer((buffer) => resolve(buffer))
  })
}

export async function generateContractPdf(
  data: ContractPdfData,
): Promise<GeneratePdfResult | null> {
  const safeNumber = sanitizeFilenamePart(data.contractNumber)
  const safeDate = sanitizeFilenamePart(data.contractDate)
  const filename = `Договор_${safeNumber}_${safeDate}.pdf`

  let targetDir = ''
  if (isTauri()) {
    const { saveDirectory } = useSaveDirectory()
    targetDir = saveDirectory.value || (await chooseSaveDirectory()) || ''
    if (!targetDir) {
      return null
    }
  }

  const [pdfMakeModule, pdfFontsModule] = await Promise.all([
    import('pdfmake/build/pdfmake'),
    import('pdfmake/build/vfs_fonts'),
  ])

  const pdfMake = ((pdfMakeModule as { default?: PdfMakeLike }).default ??
    pdfMakeModule) as unknown as PdfMakeLike
  pdfMake.vfs = extractVfs(pdfFontsModule as unknown as VfsFontsModule)

  const doc = pdfMake.createPdf(buildContractDocument(data))

  if (isTauri() && targetDir) {
    const bytes = await getPdfBuffer(doc)
    const savedPath = await savePdfBytesToDirectory(targetDir, filename, bytes)
    return { filename, savedPath }
  }

  doc.download(filename)
  return { filename }
}
