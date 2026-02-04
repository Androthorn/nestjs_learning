/**
 * ☁️ S3 DOWNLOAD - Baixando arquivos
 */

import { Injectable, NotFoundException, StreamableFile } from '@nestjs/common';
import { S3Client, GetObjectCommand, HeadObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { Readable } from 'stream';

const s3Client = new S3Client({
    region: process.env.AWS_REGION || 'sa-east-1',
});

@Injectable()
export class S3DownloadService {
    private readonly bucket = process.env.S3_BUCKET || 'meu-bucket';

    // Download como Buffer
    async download(key: string): Promise<Buffer> {
        const response = await s3Client.send(new GetObjectCommand({
            Bucket: this.bucket,
            Key: key,
        }));

        const stream = response.Body as Readable;
        const chunks: Buffer[] = [];
        for await (const chunk of stream) {
            chunks.push(chunk);
        }
        return Buffer.concat(chunks);
    }

    // Pre-signed URL para download direto
    async gerarUrlDownload(key: string, expiresIn = 3600): Promise<string> {
        const command = new GetObjectCommand({ Bucket: this.bucket, Key: key });
        return getSignedUrl(s3Client, command, { expiresIn });
    }

    // Verificar se existe
    async existe(key: string): Promise<boolean> {
        try {
            await s3Client.send(new HeadObjectCommand({ Bucket: this.bucket, Key: key }));
            return true;
        } catch {
            return false;
        }
    }

    // Deletar arquivo
    async delete(key: string): Promise<void> {
        await s3Client.send(new DeleteObjectCommand({ Bucket: this.bucket, Key: key }));
    }
}

/*
// Controller:
@Get(':key')
async download(@Param('key') key: string, @Res() res: Response) {
  const url = await this.s3Service.gerarUrlDownload(key);
  res.redirect(url); // Redireciona para URL temporária
}
*/

export { S3DownloadService };
