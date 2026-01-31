declare global {
  interface Window {
    omni: {
      apex: (command: string) => Promise<any>;
    };
  }
}

export {};
