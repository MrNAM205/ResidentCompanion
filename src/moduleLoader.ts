/**
 * Module Loader
 * Dynamically registers and exposes Omni's internal modules.
 * Each module must export a `name` and an `execute()` function.
 */

export interface OmniModule {
  name: string;
  execute: (input: any) => Promise<any>;
}

class ModuleRegistry {
  private modules: Map<string, OmniModule> = new Map();

  register(module: OmniModule) {
    if (!module.name || typeof module.execute !== "function") {
      throw new Error("Invalid module format");
    }
    this.modules.set(module.name, module);
  }

  get(name: string): OmniModule | undefined {
    return this.modules.get(name);
  }

  list() {
    return Array.from(this.modules.keys());
  }

  async run(name: string, input: any) {
    const mod = this.modules.get(name);
    if (!mod) throw new Error(`Module '${name}' not found`);
    return await mod.execute(input);
  }
}

export const Modules = new ModuleRegistry();
