import React, { useState } from 'react';
import { Row, Col, Select, InputNumber, Button, Space } from 'antd';
import { useSelector, useDispatch } from 'react-redux';
import { setCategory, setPriceRange, setSort } from '../../store/productsSlice';

const { Option } = Select;

const FilterBar = () => {
    const dispatch = useDispatch();
    const categories = useSelector((state) => state.products.categories);
    const filter = useSelector((state) => state.products.filter);

    const [min, setMin] = useState(filter.minPrice);
    const [max, setMax] = useState(filter.maxPrice);

    const handleApplyPrice = () => {
        dispatch(setPriceRange({ min, max }));
    };

    return (
        <Row
            gutter={[8, 8]}
            style={{
                marginBottom: 16,
                padding: 12,
                backgroundColor: '#fff',
                borderRadius: 8,
            }}
        >
            <Col xs={24} sm={12} md={8}>
                <Space>
                    <span>分类：</span>
                    <Select
                        value={filter.category}
                        style={{ minWidth: 120 }}
                        onChange={(value) => dispatch(setCategory(value))}
                    >
                        {categories.map((c) => (
                            <Option key={c} value={c}>
                                {c}
                            </Option>
                        ))}
                    </Select>
                </Space>
            </Col>
            <Col xs={24} sm={12} md={8}>
                <Space>
                    <span>价格区间：</span>
                    <InputNumber
                        placeholder="最低价"
                        value={min}
                        min={0}
                        onChange={(v) => setMin(v)}
                    />
                    <span>-</span>
                    <InputNumber
                        placeholder="最高价"
                        value={max}
                        min={0}
                        onChange={(v) => setMax(v)}
                    />
                    <Button type="primary" size="small" onClick={handleApplyPrice}>
                        应用
                    </Button>
                </Space>
            </Col>
            <Col xs={24} sm={24} md={8}>
                <Space style={{ float: 'right' }}>
                    <span>排序：</span>
                    <Select
                        value={filter.sort}
                        style={{ minWidth: 140 }}
                        onChange={(v) => dispatch(setSort(v))}
                    >
                        <Option value="default">默认</Option>
                        <Option value="priceAsc">价格从低到高</Option>
                        <Option value="priceDesc">价格从高到低</Option>
                        <Option value="salesDesc">销量优先</Option>
                    </Select>
                </Space>
            </Col>
        </Row>
    );
};

export default FilterBar;
