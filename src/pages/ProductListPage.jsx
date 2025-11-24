import React from 'react';
import { Row, Col } from 'antd';
import { useSelector } from 'react-redux';
import FilterBar from '../components/common/FilterBar.jsx';
import PaginationBar from '../components/common/PaginationBar.jsx';
import ProductCard from '../components/products/ProductCard.jsx';

const ProductListPage = () => {
    const { filtered, pagination } = useSelector((state) => state.products);
    const { current, pageSize } = pagination;

    const start = (current - 1) * pageSize;
    const end = start + pageSize;
    const pageList = filtered.slice(start, end);

    return (
        <div>
            <FilterBar />
            <Row gutter={[16, 16]}>
                {pageList.map((p) => (
                    <Col key={p.id} xs={12} sm={8} md={6} lg={6}>
                        <ProductCard product={p} />
                    </Col>
                ))}
            </Row>
            <PaginationBar />
        </div>
    );
};

export default ProductListPage;
