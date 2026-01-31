// sessionContext.ts
import { persistence } from "./persistence/persistenceEngine";

let context = persistence.read("sessionContext", {
  lastRoute: null,
  lastModule: null,
  lastError: null,
  updatedAt: null,
  data: {}
});

export const sessionContext = {
  update(data: any) {
    context = {
      ...context,
      ...data,
      updatedAt: new Date().toISOString()
    };

    persistence.write("sessionContext", context);
  },

  set(key: string, value: any) {
    context.data[key] = value;
    context.updatedAt = new Date().toISOString();
    persistence.write("sessionContext", context);
  },

  getValue(key: string) {
    return context.data[key];
  },

  get() {
    return context;
  }
};
