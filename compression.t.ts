declare module "compression" {
  import { RequestHandler } from "express";

  interface CompressionOptions {
    level?: number;
    threshold?: number | string;
    filter?: (req: any, res: any) => boolean;
  }

  function compression(options?: CompressionOptions): RequestHandler;

  export = compression;
}

// .d.ts file to declare the module manually for compression -> fast response rate of an API
