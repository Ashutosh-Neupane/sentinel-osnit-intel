import { OSINTRecord } from "../../../shared/types.js";

export interface OSINTAdapter {
  name: string;
  search(entity: string): Promise<Partial<OSINTRecord>[]>;
}
