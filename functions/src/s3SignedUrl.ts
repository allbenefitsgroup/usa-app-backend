import { GetObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const region = process.env.AWS_REGION || "us-east-2";
const bucket = process.env.S3_BUCKET_NAME || "usa-all-benefits-bucket";
const s3 = new S3Client({ region });

export async function createSignedDownloadUrl(
  key: string
): Promise<string> {
  if (!key || key.startsWith("/") || key.includes("..")) {
    throw new Error("Invalid S3 object key");
  }

  return getSignedUrl(
    s3,
    new GetObjectCommand({
      Bucket: bucket,
      Key: key,
    }),
    { expiresIn: 300 }
  );
}
