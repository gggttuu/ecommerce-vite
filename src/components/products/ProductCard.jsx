import React from 'react';
import { Card } from 'antd';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
    const navigate = useNavigate();

    return (
        <Card
            hoverable
            style={{ width: '100%' }}
            cover={
                <img
                    alt={product.name}
                    src={product.thumb}
                    style={{ objectFit: 'cover', height: 200 }}
                />
            }
            onClick={() => navigate(`/product/${product.id}`)}
        >
            <Card.Meta
                title={product.name}
                description={
                    <>
                        <div style={{ color: '#f5222d', fontWeight: 600, marginBottom: 4 }}>
                            ¥ {product.price.toFixed(2)}
                        </div>
                        <div style={{ fontSize: 12, color: '#999' }}>销量：{product.sales}</div>
                    </>
                }
            />
        </Card>
    );
};

export default ProductCard;
