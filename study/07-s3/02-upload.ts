/**
 * ☁️ S3 UPLOAD - Enviando arquivos
 */

import { Injectable } from '@nestjs/common';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

// Configuração
const s3Client = new S3Client({
    region: process.env.AWS_REGION || 'sa-east-1',
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
    },
});

@Injectable()
export class S3UploadService {
    private readonly bucket = process.env.S3_BUCKET || 'meu-bucket';

    // Upload simples
    async upload(key: string, body: Buffer, contentType: string): Promise<string> {
        await s3Client.send(new PutObjectCommand({
            Bucket: this.bucket,
            Key: key,
            Body: body,
            ContentType: contentType,
        }));

        return `https://${this.bucket}.s3.amazonaws.com/${key}`;
    }

    // Upload de arquivo Multer
    async uploadFile(file: Express.Multer.File, pasta = 'uploads') {
        const key = `${pasta}/${Date.now()}-${file.originalname}`;

        await s3Client.send(new PutObjectCommand({
            Bucket: this.bucket,
            Key: key,
            Body: file.buffer,
            ContentType: file.mimetype,
        }));

        return { url: `https://${this.bucket}.s3.amazonaws.com/${key}`, key };
    }

    // Pre-signed URL para upload direto
    async gerarUrlUpload(key: string, contentType: string): Promise<string> {
        const command = new PutObjectCommand({
            Bucket: this.bucket,
            Key: key,
            ContentType: contentType,
        });
        return getSignedUrl(s3Client, command, { expiresIn: 300 });
    }
}

/*
// Controller:
@Post()
@UseInterceptors(FileInterceptor('file'))
async upload(@UploadedFile() file: Express.Multer.File) {
  return this.s3Service.uploadFile(file);
}
*/

export { S3UploadService };
