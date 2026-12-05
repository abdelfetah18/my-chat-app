type RefDocument = {
    _type: "reference",
    _ref: string
};

class DatabaseClient {
    client: SanityClient;
    constructor(client: SanityClient);
    update<Doc extends AttributeSet>(doc_id: string, new_doc: Doc): Promise<Doc>;
    get<Params extends QueryParams, Doc extends AttributeSet>(query: string, params: Params): Promise<Doc>;
    add<Doc extends AttributeSet>(_type: string, doc: Doc): Promise<SanityDocument<Doc>>;
    createIfNotExists<Doc extends AttributeSet>(_type: string, id: string, doc: Doc): Promise<Doc>;
    delete(doc_id: string): Promise<void>;
    deleteByQuery<Params>(query: string, params: Params): Promise<void>;
    uploadAsset(data: Buffer, filename: string, doc_id: string, property_name: string): Promise<Asset>;
    async uploadAssetNew(buffer: Buffer): Promise<Asset>;
}
