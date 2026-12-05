import { SanityClient, type AttributeSet, type QueryParams, type SanityDocument, type SanityDocumentStub } from '@sanity/client';
import type { Readable } from 'stream';

export default class DBClient implements DatabaseClient {
    client: SanityClient;
    constructor(client: SanityClient) {
        this.client = client;
    }

    async update<Doc extends AttributeSet>(doc_id: string, new_doc: Doc): Promise<Doc> {
        return await this.client.patch(doc_id).set(new_doc).commit<Doc>();
    }

    async get<Params extends QueryParams, Doc extends AttributeSet>(query: string, params: Params): Promise<Doc> {
        return await this.client.fetch<Doc>(query, params);
    }

    async add<Doc extends AttributeSet>(_type: string, doc: Doc): Promise<SanityDocument<Doc>> {
        let _doc: SanityDocumentStub<Doc> = { _type, ...doc };
        return await this.client.create(_doc);
    }

    async createIfNotExists<Doc extends AttributeSet>(_type: string, id: string, doc: Doc): Promise<Doc> {
        return await this.client.createIfNotExists({ _id: id, _type, ...doc } as SanityDocumentStub<Doc> & { _id: string });
    }

    async delete(doc_id: string): Promise<void> {
        await this.client.delete(doc_id);
    }

    async deleteByQuery<Params>(query: string, params: Params): Promise<void> {
        // @ts-ignore
        await this.client.delete({ query, params });
    }

    async uploadAsset(data: Buffer, filename: string, doc_id: string, property_name: string): Promise<Asset> {
        let imageAsset = await this.client.assets.upload('image', data, { filename });

        await this.client.patch(doc_id).set({
            [property_name]: {
                _type: 'image',
                asset: {
                    _type: "reference",
                    _ref: imageAsset._id
                }
            }
        }).commit();

        return imageAsset;
    }

    async uploadAssetNew(buffer: Buffer): Promise<Asset> {
        return await this.client.assets.upload("image", buffer);
    }
}
