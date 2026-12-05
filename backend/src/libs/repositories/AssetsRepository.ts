import { readFileSync } from "fs";


import { basename } from "path";
import { ASSET_PROPS, USER_PROPS } from "../database/props.js";
import type { UpdateUserForm } from "../../zod-schemas/update-user-form.js";

export default class AssetsRepository {
    client: DatabaseClient;
    constructor(client: DatabaseClient) {
        this.client = client
    }

    async uploadAsset(filePath: string): Promise<Asset> {
        return await this.client.uploadAssetNew(readFileSync(filePath));
    }
}