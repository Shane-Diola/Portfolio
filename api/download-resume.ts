
export default async function handler(req: any, res: any) {
  try {
    const pdfUrl = `https://${req.headers.host}/resume.pdf`;
    const response = await fetch(pdfUrl);

    if (!response.ok) {
      return res.status(404).send("Resume not found");
    }

    const pdf = await response.arrayBuffer();

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="Shane_Diola_Resume.pdf"'
    );

    return res.status(200).send(BufferlessResponse(pdf));
  } catch (error) {
    return res.status(500).send("Unable to download resume");
  }
}

function BufferlessResponse(data: ArrayBuffer) {
  return new Uint8Array(data);
}
