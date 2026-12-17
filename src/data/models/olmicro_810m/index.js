// Olmicro 810M Base: Ai2 hybrid 基座；官方参数 810.4M
// 15 层：12 GDN + 3 全注意力；GQA 16Q/8KV，hidden=1024，head_dim=128（hidden/head_dim=8，推不出 Q 头数）
// 仓创建 2026-11-15，权重 lastModified 2026-11-30 解禁
// Source: https://huggingface.co/allenai/olmicro-810m-base/blob/main/config.json
export default {
    id: 'olmicro_810m',
    name: 'Olmicro 810M',
    type: 'dense',
    params: 0.810,
    layers: 15,
    linear_attention_layers: 12,
    local_layers: 12,
    sliding_window: 0,
    query_heads: 16,
    kv_heads: 8,
    head_dim: 128,
    hidden_size: 1024,
    max_ctx: 65536,
    tags: ['chat'],
    released: '2026-11',
    links: {
        hf: 'https://huggingface.co/allenai/olmicro-810m-base',
        ms: 'https://modelscope.cn/models/allenai/olmicro-810m-base',
    },
}
