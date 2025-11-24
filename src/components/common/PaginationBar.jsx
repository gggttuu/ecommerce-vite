import React from 'react';
import { Pagination } from 'antd';
import { useSelector, useDispatch } from 'react-redux';
import { setPage } from '../../store/productsSlice';

const PaginationBar = () => {
    const dispatch = useDispatch();
    const { filtered, pagination } = useSelector((state) => state.products);

    return (
        <div style={{ marginTop: 16, textAlign: 'center' }}>
            <Pagination
                current={pagination.current}
                pageSize={pagination.pageSize}
                total={filtered.length}
                onChange={(page) => dispatch(setPage(page))}
                showSizeChanger={false}
            />
        </div>
    );
};

export default PaginationBar;
