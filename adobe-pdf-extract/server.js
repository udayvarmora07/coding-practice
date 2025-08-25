// import express from "express";
// import "dotenv/config";
// import { fileURLToPath } from "url";
// import path from "path";
// import multer from "multer";
// import {
//   ServicePrincipalCredentials,
//   PDFServices,
//   MimeType,
//   ExtractPDFParams,
//   ExtractElementType,
//   ExtractPDFJob,
//   ExtractPDFResult,
//   SDKError,
//   ServiceUsageError,
//   ServiceApiError,
// } from "@adobe/pdfservices-node-sdk";
// import fs from "fs";
// import extract from "extract-zip";

// const app = express();
// const PORT = 3000;

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "/views"));
// app.use(express.static(path.join(__dirname, "/public")));

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "./public/uploads");
//   },
//   filename: (req, file, cb) => {
//     cb(
//       null,
//       `${file.originalname.split(".")[0]}-${Date.now()}.${
//         file.mimetype.split("/")[1]
//       }`
//     );
//   },
// });

// const fileFilter = (req, file, cb) => {
//   if (file.mimetype == "application/pdf") {
//     cb(null, true);
//   } else {
//     cb(new Error("File Type Error!"));
//   }
// };

// const upload = multer({
//   storage: storage,
//   fileFilter: fileFilter,
// });

// app.get("/", (req, res) => {
//   res.render("index");
// });

// app.post("/extract-pdf", upload.single("fileInput"), async (req, res) => {
//   let readStream;
//   try {
//     // Initial setup, create credentials instance
//     const credentials = new ServicePrincipalCredentials({
//       clientId: process.env.PDF_SERVICES_CLIENT_ID,
//       clientSecret: process.env.PDF_SERVICES_CLIENT_SECRET,
//     });

//     // Creates a PDF Services instance
//     const pdfServices = new PDFServices({ credentials });

//     // Creates an asset(s) from source file(s) and upload
//     readStream = fs.createReadStream(req.file.path);
//     // readStream = fs.createReadStream("./public/uploads/extractPDFInput.pdf");
//     const inputAsset = await pdfServices.upload({
//       readStream,
//       mimeType: MimeType.PDF,
//     });

//     // Create parameters for the job
//     const params = new ExtractPDFParams({
//       elementsToExtract: [ExtractElementType.TEXT, ExtractElementType.TABLES],
//       getStylingInfo: true,
//     });

//     // Creates a new job instance
//     const job = new ExtractPDFJob({ inputAsset, params });

//     // Submit the job and get the job result
//     const pollingURL = await pdfServices.submit({ job });
//     const pdfServicesResponse = await pdfServices.getJobResult({
//       pollingURL,
//       resultType: ExtractPDFResult,
//     });

//     // Get content from the resulting asset(s)
//     const resultAsset = pdfServicesResponse.result.resource;
//     const streamAsset = await pdfServices.getContent({ asset: resultAsset });

//     // Creates a write stream and copy stream asset's content to it
//     const outputFilePath = `./public/uploads/output-${Date.now()}.zip`;
//     console.log(`Saving asset at ${outputFilePath}`);

//     const writeStream = fs.createWriteStream(outputFilePath);
//     streamAsset.readStream.pipe(writeStream);
//     console.log(path.join(__dirname, `${outputFilePath.split(".")[1]}`));
//     await extract(outputFilePath, {
//       dir: path.join(__dirname, `${outputFilePath.split(".")[1]}`),
//     });
//     fs.unlinkSync(req.file.path);
//     fs.unlinkSync(outputFilePath);

//     const data = await import(
//       `.${outputFilePath.split(".")[1]}/structuredData.json`,
//       { with: { type: "json" } }
//     );
//     console.log("data: ", data);
//     // if(data) {
//     //   fs.unlinkSync(`.${outputFilePath.split(".")[1]}/structuredData.json`)
//     // }

//     let categoryQue = {};
//     const nums = "1234567890";
//     const alphabets = `abcdefghijklmnopqrtuvwxyz`;
//     let categoryName;
//     let questionText;
//     let objectId;
//     let counter = 0;
//     data.default.elements.forEach((ele) => {
//       if (
//         !ele.Kids &&
//         ele["Text"] &&
//         ele.TextSize > 16 &&
//         ele.attributes.TextAlign == "Center"
//       ) {
//         categoryName = ele["Text"].trim();
//         categoryQue[`${categoryName}`] = {};
//         categoryQue[`${categoryName}`][`categoryName`] = categoryName;
//         categoryQue[`${categoryName}`][`questions`] = [];
//         return;
//       } else {
//         // let questionText;
//         // let objectId;
//         // let counter;
//         ele.Kids.forEach((kid) => {
//           // console.log("numCheck: ", `${kid["Text"].trim()}`, kid["Text"].trim().match(/^[0-9]\.$/));
//           // console.log("alphabetCheck: ", `${kid["Text"].trim()}`, kid["Text"]
//           //   .trim()
//           //   .match(/^[a-zA-Z]\)$/));

//           if (!kid["Text"]) {
//             return;
//           } else if (
//             kid["Text"].trim().match(/^[0-9]+\.$/)
//           ) {
//             objectId = kid.ObjectID;
//             counter = 0;
//             return;
//           } else if ((objectId = kid.ObjectID - 1 && kid["Text"])) {
//             if (
//               kid["Text"]
//                 .trim()
//                 .match(/^[a-zA-Z]\)$/)
//             ) {
//               objectId = kid.ObjectID;
//               counter++;
//               return;
//             } else {
//               if (counter > 0) {
//                 categoryQue[`${categoryName}`][`questions`].forEach((q) => {
//                   if (q.questionText == questionText) {
//                     if (kid.Font.name.includes("Bold")) {
//                       q["answer"] = kid["Text"].trim();
//                       q[`option${counter}`] = kid["Text"].trim();
//                     } else {
//                       q[`option${counter}`] = kid["Text"].trim();
//                     }
//                   }
//                 });
//                 return;
//               }
//               else {
//                 questionText = kid["Text"].trim();
//                 categoryQue[`${categoryName}`][`questions`].push({
//                   questionText: questionText,
//                 });
//                 objectId = kid.ObjectID;
//                 return;
//               }
//             }
//           }
//         });
//       }
//     });

//     console.log("categoryQue: ", categoryQue);
//     console.log("categoryQue: ", categoryQue["Abcd"]["questions"]);
//     console.log("categoryQue: ", categoryQue["Efgh"]["questions"]);
//   } catch (err) {
//     if (
//       err instanceof SDKError ||
//       err instanceof ServiceUsageError ||
//       err instanceof ServiceApiError
//     ) {
//       console.log("Exception encountered while executing operation", err);
//     } else {
//       console.log("Exception encountered while executing operation", err);
//     }
//   } finally {
//     readStream?.destroy();
//   }
// });

// app.listen(PORT, () => {
//   console.log(`Server Listening on PORT: ${PORT}`);
// });

import express from "express";
import "dotenv/config";
import { fileURLToPath } from "url";
import path from "path";
import multer from "multer";
import {
  ServicePrincipalCredentials,
  PDFServices,
  MimeType,
  ExtractPDFParams,
  ExtractElementType,
  ExtractPDFJob,
  ExtractPDFResult,
  SDKError,
  ServiceUsageError,
  ServiceApiError,
} from "@adobe/pdfservices-node-sdk";
import fs from "fs";
import extract from "extract-zip";

const app = express();
const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));
app.use(express.static(path.join(__dirname, "/public")));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./public/uploads");
  },
  filename: (req, file, cb) => {
    cb(
      null,
      `${file.originalname.split(".")[0]}-${Date.now()}.${
        file.mimetype.split("/")[1]
      }`
    );
  },
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype == "application/pdf") {
    cb(null, true);
  } else {
    cb(new Error("File Type Error!"));
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
});

app.get("/", (req, res) => {
  res.render("index");
});

app.post("/extract-pdf", upload.single("fileInput"), async (req, res) => {
  let readStream;
  try {
    // Initial setup, create credentials instance
    const credentials = new ServicePrincipalCredentials({
      clientId: process.env.PDF_SERVICES_CLIENT_ID,
      clientSecret: process.env.PDF_SERVICES_CLIENT_SECRET,
    });

    // Creates a PDF Services instance
    const pdfServices = new PDFServices({ credentials });

    // Creates an asset(s) from source file(s) and upload
    readStream = fs.createReadStream(req.file.path);
    // readStream = fs.createReadStream("./public/uploads/extractPDFInput.pdf");
    const inputAsset = await pdfServices.upload({
      readStream,
      mimeType: MimeType.PDF,
    });

    // Create parameters for the job
    const params = new ExtractPDFParams({
      elementsToExtract: [ExtractElementType.TEXT, ExtractElementType.TABLES],
      getStylingInfo: true,
    });

    // Creates a new job instance
    const job = new ExtractPDFJob({ inputAsset, params });

    // Submit the job and get the job result
    const pollingURL = await pdfServices.submit({ job });
    const pdfServicesResponse = await pdfServices.getJobResult({
      pollingURL,
      resultType: ExtractPDFResult,
    });

    // Get content from the resulting asset(s)
    const resultAsset = pdfServicesResponse.result.resource;
    const streamAsset = await pdfServices.getContent({ asset: resultAsset });

    // Creates a write stream and copy stream asset's content to it
    const outputFilePath = `./public/uploads/output-${Date.now()}.zip`;
    console.log(`Saving asset at ${outputFilePath}`);

    const writeStream = fs.createWriteStream(outputFilePath);
    streamAsset.readStream.pipe(writeStream);
    // console.log(path.join(__dirname, `${outputFilePath.split(".")[1]}`));
    await extract(outputFilePath, {
      dir: path.join(__dirname, `${outputFilePath.split(".")[1]}`),
    });
    fs.unlinkSync(req.file.path);
    fs.unlinkSync(outputFilePath);

    const data = await import(
      `.${outputFilePath.split(".")[1]}/structuredData.json`,
      { with: { type: "json" } }
    );
    // console.log("data: ", data);
    if(data) {
      fs.rmSync(`.${outputFilePath.split(".")[1]}`, { force: true, recursive: true })
    }

    let categoryQue = [];
    let categoryName;
    let questionText;
    let objectId;
    let counter = 0;
    data.default.elements.forEach((ele) => {
      if (
        !ele.Kids &&
        ele["Text"] &&
        ele.TextSize >= 16 &&
        ele.attributes.TextAlign == "Center"
      ) {
        categoryName = ele["Text"].trim();
        categoryQue.push({ categoryName: categoryName, questions: [] });
        // categoryQue[`${categoryName}`][`categoryName`] = categoryName;
        // categoryQue[`${categoryName}`][`questions`] = [];
        return;
      } else {
        ele.Kids.forEach((kid) => {
          if (!kid["Text"]) {
            return;
          } else if (kid["Text"].trim().match(/^[0-9]+\.$/)) {
            objectId = kid.ObjectID;
            counter = 0;
            return;
          } else if ((objectId = kid.ObjectID - 1 && kid["Text"])) {
            if (kid["Text"].trim().match(/^[a-zA-Z]\)$/)) {
              objectId = kid.ObjectID;
              counter++;
              return;
            } else {
              if (counter > 0) {
                categoryQue.forEach((c) => {
                  if ((c.categoryName == categoryName)) {
                    c.questions.forEach((q) => {
                      if (q.questionText == questionText) {
                        if (kid.Font.name.includes("Bold")) {
                          q["answer"] = kid["Text"].trim();
                          q[`option${counter}`] = kid["Text"].trim();
                        } else {
                          q[`option${counter}`] = kid["Text"].trim();
                        }
                      }
                    });
                  }
                });
                return;
              } else {
                questionText = kid["Text"].trim();
                categoryQue.forEach((c) => {
                  if (c.categoryName == categoryName) {
                    c.questions.push({
                      questionText: questionText,
                    });
                  }
                });
                objectId = kid.ObjectID;
                return;
              }
            }
          }
        });
      }
    });

    console.log("categoryQue: ", categoryQue);
    console.log("categoryQue: ", categoryQue[0]["questions"]);
    console.log("categoryQue: ", categoryQue[1]["questions"]);
  } catch (err) {
    if (
      err instanceof SDKError ||
      err instanceof ServiceUsageError ||
      err instanceof ServiceApiError
    ) {
      console.log("Exception encountered while executing operation", err);
    } else {
      console.log("Exception encountered while executing operation", err);
    }
  } finally {
    readStream?.destroy();
  }
});

app.listen(PORT, () => {
  console.log(`Server Listening on PORT: ${PORT}`);
});
