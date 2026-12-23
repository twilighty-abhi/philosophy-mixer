// Prints the text of a PDF (first N pages) and its page count, using macOS PDFKit.
// Usage: pdf-text <file.pdf> [maxPages]
import Foundation
import PDFKit
let a = CommandLine.arguments
guard a.count > 1, let doc = PDFDocument(url: URL(fileURLWithPath: a[1])) else { print("PAGES:0"); exit(1) }
let maxP = a.count > 2 ? Int(a[2]) ?? 5 : 5
print("PAGES:\(doc.pageCount)")
var out = ""
for i in 0..<min(doc.pageCount, maxP) { out += (doc.page(at: i)?.string ?? "") + "\n" }
print(out)
