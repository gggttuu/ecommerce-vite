import { createSlice } from '@reduxjs/toolkit';
import { mockProducts } from '../mock/products';

const initialState = {
    allProducts: mockProducts, // 所有商品
    filtered: mockProducts,    // 筛选+排序后的结果
    categories: ['全部', '手机', '电脑', '耳机', '家电'],
    filter: {
        category: '全部',
        minPrice: null,
        maxPrice: null,
        sort: 'default', // default | priceAsc | priceDesc | salesDesc
    },
    pagination: {
        current: 1,
        pageSize: 12,
    },
};

const applyFilterAndSort = (state) => {
    let list = [...state.allProducts];

    // 分类筛选
    if (state.filter.category !== '全部') {
        list = list.filter((p) => p.category === state.filter.category);
    }

    // 价格筛选
    if (state.filter.minPrice != null) {
        list = list.filter((p) => p.price >= state.filter.minPrice);
    }
    if (state.filter.maxPrice != null) {
        list = list.filter((p) => p.price <= state.filter.maxPrice);
    }

    // 排序
    switch (state.filter.sort) {
        case 'priceAsc':
            list.sort((a, b) => a.price - b.price);
            break;
        case 'priceDesc':
            list.sort((a, b) => b.price - a.price);
            break;
        case 'salesDesc':
            list.sort((a, b) => b.sales - a.sales);
            break;
        default:
            break;
    }

    state.filtered = list;
};

const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        setCategory(state, action) {
            state.filter.category = action.payload;
            state.pagination.current = 1;
            applyFilterAndSort(state);
        },
        setPriceRange(state, action) {
            const { min, max } = action.payload;
            state.filter.minPrice = min;
            state.filter.maxPrice = max;
            state.pagination.current = 1;
            applyFilterAndSort(state);
        },
        setSort(state, action) {
            state.filter.sort = action.payload;
            applyFilterAndSort(state);
        },
        setPage(state, action) {
            state.pagination.current = action.payload;
        },
    },
});

export const { setCategory, setPriceRange, setSort, setPage } = productsSlice.actions;
export default productsSlice.reducer;
