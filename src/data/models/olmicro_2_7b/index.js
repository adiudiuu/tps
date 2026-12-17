// Olmicro 2.7B Base: Ai2 全开源 hybrid 基座，Gated DeltaNet + 全注意力 4:1，无位置编码
// 仓创建 2026-11-15，权重 lastModified 2026-11-30 在本窗口解禁；官方参数 2.69B
// 30 层：24 GDN + 6 全注意力；GQA 16Q/8KV，hidden=1536，head_dim=128（hidden/head_dim=12，推不出 Q 头数）
// max_ctx 取 config 原生 max_position_embeddings=65536
// Source: https://huggingface.co/allenai/olmicro-2.7b-base/blob/main/config.json
export default {
    id: 'olmicro_2_7b',
    name: 'Olmicro 2.7B',
    type: 'dense',
    params: 2.69,
    layers: 30,
    linear_attention_layers: 24,
    local_layers: 24,
    sliding_window: 0,
    query_heads: 16,
    kv_heads: 8,
    head_dim: 128,
    hidden_size: 1536,
    max_ctx: 65536,
    tags: ['chat'],
    released: '2026-11',
    links: {
        hf: 'https://huggingface.co/allenai/olmicro-2.7b-base',
        ms: 'https://modelscope.cn/models/allenai/olmicro-2.7b-base',
    },
}
