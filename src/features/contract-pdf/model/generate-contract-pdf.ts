import { buildContractDocument } from './build-document'
import type { ContractPdfData } from './types'

interface PdfMakeLike {
  vfs?: Record<string, string>
  createPdf: (docDefinition: ReturnType<typeof buildContractDocument>) => {
    download: (filename: string) => void
  }
}

interface VfsFontsModule {
  default?: VfsFontsModule | Record<string, string>
  pdfMake?: { vfs?: Record<string, string> }
  vfs?: Record<string, string>
}

function extractVfs(mod: VfsFontsModule): Record<string, string> {
  const root = (mod.default ?? mod) as VfsFontsModule
  return (root.pdfMake?.vfs ?? root.vfs ?? root) as Record<string, string>
}

export async function generateContractPdf(data: ContractPdfData): Promise<void> {
  const [pdfMakeModule, pdfFontsModule] = await Promise.all([
    import('pdfmake/build/pdfmake'),
    import('pdfmake/build/vfs_fonts'),
  ])

  const pdfMake = ((pdfMakeModule as { default?: PdfMakeLike }).default ??
    pdfMakeModule) as unknown as PdfMakeLike
  pdfMake.vfs = extractVfs(pdfFontsModule as unknown as VfsFontsModule)

  const docDefinition = buildContractDocument(data)
  pdfMake.createPdf(docDefinition).download(`Договор_${data.contractNumber}_${data.contractDate}.pdf`)
}
