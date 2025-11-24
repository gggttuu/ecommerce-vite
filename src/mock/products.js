import Mock from 'mockjs';

const Random = Mock.Random;

// 生成 50 个商品
export const mockProducts = Mock.mock({
    'list|50': [
        {
            'id|+1': 1,
            name: () => Random.ctitle(5, 12),
            desc: () => Random.csentence(10, 20),
            category: () => Random.pick(['手机', '电脑', '耳机', '家电']),
            price: () => Random.float(99, 9999, 0, 2),
            sales: () => Random.integer(0, 5000),
            thumb: () => Random.image('300x300', Random.color(), '#FFF', '商品'),
            specs: () => [
                { name: '颜色', options: ['黑色', '白色', '蓝色'] },
                { name: '容量', options: ['64G', '128G', '256G'] },
            ],
        },
    ],
}).list;
