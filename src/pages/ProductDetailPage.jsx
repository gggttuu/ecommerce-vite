import React, { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Row, Col, Card, Button, Typography } from 'antd';
import SpecSelector from '../components/products/SpecSelector.jsx';
import { addToCart } from '../store/cartSlice';

const { Title, Paragraph, Text } = Typography;

const ProductDetailPage = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const products = useSelector((state) => state.products.allProducts);
    const product = products.find((p) => String(p.id) === id);

    const [selectedSpecs, setSelectedSpecs] = useState({});

    const specsText = useMemo(() => {
        const entries = Object.entries(selectedSpecs);
        if (entries.length === 0) return '';
        return entries.map(([k, v]) => `${k}:${v}`).join(' / ');
    }, [selectedSpecs]);

    if (!product) {
        return <div>商品不存在</div>;
    }

    const handleAddToCart = () => {
        dispatch(
            addToCart({
                id: product.id,
                name: product.name,
                price: product.price,
                specsText,
            })
        );
    };

    const allSpecsSelected =
        !product.specs ||
        product.specs.length === 0 ||
        product.specs.every((s) => selectedSpecs[s.name]);

    return (
        <Card>
            <Row gutter={[16, 16]}>
                <Col xs={24} md={10}>
                    <img
                        src={product.thumb}
                        alt={product.name}
                        style={{
                            width: '100%',
                            maxWidth: 400,
                            objectFit: 'cover',
                            borderRadius: 8,
                        }}
                    />
                </Col>
                <Col xs={24} md={14}>
                    <Title level={3}>{product.name}</Title>
                    <div style={{ marginBottom: 8 }}>
                        <Text type="danger" style={{ fontSize: 24, fontWeight: 600 }}>
                            ¥ {product.price.toFixed(2)}
                        </Text>
                    </div>
                    <div style={{ marginBottom: 8, color: '#999' }}>销量：{product.sales}</div>
                    <Paragraph>{product.desc}</Paragraph>

                    <SpecSelector
                        specs={product.specs}
                        selectedSpecs={selectedSpecs}
                        onChange={setSelectedSpecs}
                    />

                    <div style={{ marginTop: 24 }}>
                        <Button
                            type="primary"
                            size="large"
                            disabled={!allSpecsSelected}
                            onClick={handleAddToCart}
                        >
                            {allSpecsSelected ? '加入购物车' : '请选择完整规格'}
                        </Button>
                    </div>
                </Col>
            </Row>
        </Card>
    );
};

export default ProductDetailPage;
