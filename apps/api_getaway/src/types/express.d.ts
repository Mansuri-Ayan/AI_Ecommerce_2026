declare global {
  namespace Express {
    interface Request {
      user: { name: string };
      requestId: string;
    }
  }
}

export {};
