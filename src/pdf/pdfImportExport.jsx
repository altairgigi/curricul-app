import { pdf } from "@react-pdf/renderer";
import { decodePDFRawStream, PDFArray, PDFDict, PDFDocument, PDFName, PDFRawStream } from "pdf-lib";
import { CURRENT_VERSION, STORAGE_KEY } from "../data/defaultData";
import CvPdfDocument from "./CvPdfDocument";

function normalise(string) {
  if(string == null) {
    return "";
  }

  if(typeof string === "string") {
    let normalisedString = string.toLowerCase();
    normalisedString = normalisedString.normalize("NFD");
    normalisedString = normalisedString.replace(/[\u0300-\u036f]/g, "").replace(/[ ]+/g, "-").replace(/[^a-z0-9-]/g, "").replace(/^[-]+|[-]+$/g, "").replace(/[-]{2,}/g, "-");
    
    return normalisedString;
  }

  return ""
};

export async function exportPdf (payload) {
  const fileName = (() => {
    if(payload != null && typeof payload === "object" && Array.isArray(payload.data)) {
      const section = payload.data.find(section => section.type === "general");
      const firstName = normalise(section?.data?.firstName ? section?.data?.firstName : "");
      const lastName = normalise(section?.data?.lastName ? section?.data?.lastName : "");
      
      if(firstName && firstName.trim().length > 0) {
        if(lastName && lastName.trim().length > 0) {
          return `cv_${firstName}_${lastName}.pdf`;
        }
        else {
          return `cv_${firstName}.pdf`;
        }
      }
      else if(lastName && lastName.trim().length > 0) {
          return `cv_${lastName}.pdf`;
      }
    }

    return `cv_resume.pdf`
  })();

  const serialisedPayload = JSON.stringify(payload, null, 2);
  const attachment = new TextEncoder().encode(serialisedPayload);

  const doc = <CvPdfDocument data={payload.data} theme={payload.theme} lang={payload.lang} />

  const blob = await pdf(doc).toBlob();
  const arrayBuffer = await blob.arrayBuffer();
  const docBytes = new Uint8Array(arrayBuffer);

  const pdfDoc = await PDFDocument.load(docBytes);
  await pdfDoc.attach(attachment, `${STORAGE_KEY}.json`, {mimeType:"application/json", description: "Serialised CV payload", creationDate: new Date(), modificationDate: new Date()});
  const finalDocBytes = await pdfDoc.save();

  const downloadBlob = new Blob([finalDocBytes], {type: "application/pdf"});
  const url = URL.createObjectURL(downloadBlob);

  let link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000)
};

export async function importPdf(file) {
  const buffer = await file.arrayBuffer();
  const pdfDoc = await PDFDocument.load(buffer);

  if(!pdfDoc.catalog.lookup(PDFName.of("Names"))) {
    throw new Error("Missing Names from catalog");
  };
  const names = pdfDoc.catalog.lookup(PDFName.of("Names"), PDFDict);
  
  if(!names.has(PDFName.of("EmbeddedFiles"))) {
    throw new Error("Missing EmbeddedFiles from Names");
  };
  const embedded = names.lookup(PDFName.of("EmbeddedFiles"), PDFDict);
  
  if(!embedded.has(PDFName.of("Names"))) {
    throw new Error("Missing Names from EmbeddedFiles")
  };
  const embeddedNames = embedded.lookup(PDFName.of("Names"), PDFArray);

  for (let i = 0; i < embeddedNames.size(); i += 2) {
    const fileName = embeddedNames.lookup(i).decodeText();

    if(fileName === `${STORAGE_KEY}.json`) {
      const fileSpec = embeddedNames.lookup(i + 1, PDFDict);

      const efDict = fileSpec.lookup(PDFName.of("EF"), PDFDict);
      const stream = efDict.lookup(PDFName.of("F"), PDFRawStream);
      const decodedStream = decodePDFRawStream(stream);
      const bytes = decodedStream.decode();
      const attachment = new TextDecoder().decode(bytes);
      const data = JSON.parse(attachment);

      if(data == null && typeof data === "object" && !Array.isArray(data)) {
        throw new Error("CV Data Null or Undefined");
      }
      if(data.version !== CURRENT_VERSION) {
        throw new Error("Wrong Version");
      }
      if(!["data", "lang", "theme"].every(field => Object.hasOwn(data, field) && data[field] != null)) {
        throw new Error("CV Data Corrupt or Incomplete");
      }

      return [data.data, data.lang, data.theme];
    }
  }

  throw new Error("Missing Data");
};