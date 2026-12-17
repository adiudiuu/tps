// Olmicro 1.4B Base: Ai2 hybrid 基座，与 2.7B 同配方；官方参数 1.42B
// 20 层：16 GDN + 4 全注意力；GQA 16Q/8KV，hidden=1280，head_dim=128（hidden/head_dim=10，推不出 Q 头数）
// 仓创建 2026-11-15，权重 lastModified 2026-11-30 解禁
// Source: https://huggingface.co/allenai/olmicro-1.4b-base/blob/main/config.json
export default {
    id: 'olmicro_1_4b',
    name: 'Olmicro 1.4B',
    type: 'dense',
    params: 1.42,
    layers: 20,
    linear_attention_layers: 16,
    local_layers: 16,
    sliding_window: 0,
    query_heads: 16,
    kv_heads: 8,
    head_dim: 128,
    hidden_size: 1280,
    max_ctx: 65536,
    tags: ['chat'],
    released: '2026-11',
    links: {
        hf: 'https://huggingface.co/allenai/olmicro-1.4b-base',
        ms: 'https://modelscope.cn/models/allenai/olmicro-1.4b-base',
    },
}
