// Olmicro 275M Base: Ai2 hybrid 基座；官方参数 275.5M
// 10 层：8 GDN + 2 全注意力；MHA 8Q/8KV，hidden=640，head_dim=128（hidden/head_dim=5，推不出 Q 头数）
// 仓创建 2026-11-15，权重 lastModified 2026-11-30 解禁
// Source: https://huggingface.co/allenai/olmicro-275m-base/blob/main/config.json
export default {
    id: 'olmicro_275m',
    name: 'Olmicro 275M',
    type: 'dense',
    params: 0.276,
    layers: 10,
    linear_attention_layers: 8,
    local_layers: 8,
    sliding_window: 0,
    query_heads: 8,
    kv_heads: 8,
    head_dim: 128,
    hidden_size: 640,
    max_ctx: 65536,
    tags: ['chat'],
    released: '2026-11',
    links: {
        hf: 'https://huggingface.co/allenai/olmicro-275m-base',
        ms: 'https://modelscope.cn/models/allenai/olmicro-275m-base',
    },
}
