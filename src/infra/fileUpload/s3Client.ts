import AWS from 'aws-sdk';
import { ManagedUpload } from 'aws-sdk/clients/s3';
import config from '../../environment';
import { logConsole } from '../../utils/logger';

export class S3Service {
  private s3: AWS.S3;
  private bucketName: string;

  constructor() {
    // Configure AWS
    AWS.config.update({
      region: config.AWS_REGION,
      accessKeyId: config.AWS_ACCESS_KEY_ID,
      secretAccessKey: config.AWS_SECRET_ACCESS_KEY,
    });

    this.s3 = new AWS.S3();
    this.bucketName = config.AWS_S3_BUCKET;
  }

  /**
   * Upload file to S3
   */
  async uploadFile(
    file: Buffer,
    fileName: string,
    contentType: string,
    folder: string = 'uploads'
  ): Promise<ManagedUpload.SendData> {
    try {
      const key = `${folder}/${Date.now()}-${fileName}`;

      const params: AWS.S3.PutObjectRequest = {
        Bucket: this.bucketName,
        Key: key,
        Body: file,
        ContentType: contentType,
        ACL: 'public-read', // Change as per your requirements
      };

      const result = await this.s3.upload(params).promise();
      
      logConsole.info('File uploaded to S3', { key, location: result.Location });
      
      return result;
    } catch (error) {
      logConsole.error('Error uploading file to S3', error);
      throw new Error('Failed to upload file');
    }
  }

  /**
   * Get file from S3
   */
  async getFile(key: string): Promise<AWS.S3.GetObjectOutput> {
    try {
      const params: AWS.S3.GetObjectRequest = {
        Bucket: this.bucketName,
        Key: key,
      };

      const result = await this.s3.getObject(params).promise();
      
      logConsole.info('File retrieved from S3', { key });
      
      return result;
    } catch (error) {
      logConsole.error('Error getting file from S3', error);
      throw new Error('Failed to get file');
    }
  }

  /**
   * Delete file from S3
   */
  async deleteFile(key: string): Promise<void> {
    try {
      const params: AWS.S3.DeleteObjectRequest = {
        Bucket: this.bucketName,
        Key: key,
      };

      await this.s3.deleteObject(params).promise();
      
      logConsole.info('File deleted from S3', { key });
    } catch (error) {
      logConsole.error('Error deleting file from S3', error);
      throw new Error('Failed to delete file');
    }
  }

  /**
   * Get signed URL for temporary access
   */
  async getSignedUrl(key: string, expiresIn: number = 3600): Promise<string> {
    try {
      const params: AWS.S3.GetObjectRequest = {
        Bucket: this.bucketName,
        Key: key,
      };

      const url = await this.s3.getSignedUrlPromise('getObject', {
        ...params,
        Expires: expiresIn,
      });

      logConsole.info('Signed URL generated', { key, expiresIn });

      return url;
    } catch (error) {
      logConsole.error('Error generating signed URL', error);
      throw new Error('Failed to generate signed URL');
    }
  }

  /**
   * List files in a folder
   */
  async listFiles(folder: string = 'uploads'): Promise<AWS.S3.ObjectList> {
    try {
      const params: AWS.S3.ListObjectsV2Request = {
        Bucket: this.bucketName,
        Prefix: folder,
      };

      const result = await this.s3.listObjectsV2(params).promise();
      
      logConsole.info('Files listed from S3', { folder, count: result.Contents?.length || 0 });
      
      return result.Contents || [];
    } catch (error) {
      logConsole.error('Error listing files from S3', error);
      throw new Error('Failed to list files');
    }
  }

  /**
   * Check if file exists
   */
  async fileExists(key: string): Promise<boolean> {
    try {
      const params: AWS.S3.HeadObjectRequest = {
        Bucket: this.bucketName,
        Key: key,
      };

      await this.s3.headObject(params).promise();
      return true;
    } catch (error: any) {
      if (error.code === 'NotFound') {
        return false;
      }
      logConsole.error('Error checking file existence', error);
      throw new Error('Failed to check file existence');
    }
  }

  /**
   * Copy file within S3
   */
  async copyFile(sourceKey: string, destinationKey: string): Promise<void> {
    try {
      const params: AWS.S3.CopyObjectRequest = {
        Bucket: this.bucketName,
        CopySource: `${this.bucketName}/${sourceKey}`,
        Key: destinationKey,
      };

      await this.s3.copyObject(params).promise();
      
      logConsole.info('File copied in S3', { sourceKey, destinationKey });
    } catch (error) {
      logConsole.error('Error copying file in S3', error);
      throw new Error('Failed to copy file');
    }
  }
}

export default new S3Service();

