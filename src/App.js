import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import Header from './components/Header';
import Filters from './components/Filters';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import { FaChevronLeft, FaCheck } from 'react-icons/fa';
import './App.css';

const App = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filters, setFilters] = useState({
        category: '',
        priceRange: [0, 1000],
        rating: 0,
        idealFor: 'All'
    });
    const [searchQuery, setSearchQuery] = useState('');
    // Initialize isFilterVisible to true for desktop default view
    const [isFilterVisible, setIsFilterVisible] = useState(true); 
    const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false);
    const [currentSort, setCurrentSort] = useState('RECOMMENDED');

    // useCallback to memoize the applyFilters function
    const applyFilters = useCallback(() => {
        let filtered = products.filter(product => {
            // Category filter
            if (filters.category && product.category !== filters.category) {
                return false;
            }
            
            // Price range filter
            if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) {
                return false;
            }
            
            // Rating filter
            if (filters.rating > 0 && product.rating.rate < filters.rating) {
                return false;
            }
            
            // Ideal for filter
            if (filters.idealFor !== 'All') {
                const categoryMap = {
                    'Men': "men's clothing",
                    'Women': "women's clothing"
                };
                
                if (categoryMap[filters.idealFor] && product.category !== categoryMap[filters.idealFor]) {
                    return false;
                }
                
                if (filters.idealFor === 'Baby & Kids' && (product.category === "men's clothing" || product.category === "women's clothing")) {
                    return false;
                }
            }
            
            // Search query filter
            if (searchQuery && !product.title.toLowerCase().includes(searchQuery.toLowerCase())) {
                return false;
            }
            
            return true;
        });
        
        setFilteredProducts(filtered);
    }, [products, filters, searchQuery]);

    // Fetch product data from the API
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await axios.get('https://fakestoreapi.com/products');
                setProducts(response.data);
                setFilteredProducts(response.data);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch products. Please try again later.');
                setLoading(false);
                console.error('API error:', err);
            }
        };

        fetchProducts();
    }, []);

    // Apply filters when filters or search query change
    useEffect(() => {
        applyFilters();
    }, [applyFilters]);

    // Close sort dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (isSortDropdownOpen && !event.target.closest('.sort-dropdown-wrapper')) {
                setIsSortDropdownOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isSortDropdownOpen]);


    const handleFilterChange = (newFilters) => {
        setFilters(newFilters);
    };

    const handleSearch = (query) => {
        setSearchQuery(query);
    };

    const handleSortChange = (sortBy) => {
        setCurrentSort(sortBy);
        setIsSortDropdownOpen(false);

        let sortedProducts = [...filteredProducts];
        
        switch (sortBy) {
            case 'NEWEST FIRST':
                sortedProducts.sort((a, b) => b.id - a.id);
                break;
            case 'PRICE: LOW TO HIGH':
                sortedProducts.sort((a, b) => a.price - b.price);
                break;
            case 'PRICE: HIGH TO LOW':
                sortedProducts.sort((a, b) => b.price - a.price);
                break;
            case 'POPULAR':
                sortedProducts.sort((a, b) => b.rating.count - a.rating.count);
                break;
            default: // RECOMMENDED
                sortedProducts.sort((a, b) => a.id - b.id);
        }
        
        setFilteredProducts(sortedProducts);
    };

    const handleFilterToggle = () => {
        setIsFilterVisible(prev => !prev);
    };

    const retryFetch = () => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await axios.get('https://fakestoreapi.com/products');
                setProducts(response.data);
                setFilteredProducts(response.data);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch products. Please try again later.');
                setLoading(false);
            }
        };

        fetchProducts();
    };

    // Sort options array for easy rendering
    const sortOptions = [
        'RECOMMENDED',
        'NEWEST FIRST',
        'POPULAR',
        'PRICE: HIGH TO LOW',
        'PRICE: LOW TO HIGH'
    ];

    return (
        <div className="app">
            {/* Header Component */}
            <Header onSearch={handleSearch} />

            <main className="main-content-area">
                
                <p className='home'>HOME | <span className='shop'>SHOP</span></p>
                
                
                <h1 className="main-title">DISCOVER OUR PRODUCTS</h1>
                
                <p className="main-subtitle">
                    Find the perfect piece. Filter by category, material, and price to refine your personalized results.
                </p>

                {/* PRIMARY SORT/FILTER BAR - Located below the title, used for both Desktop & Mobile */}
                <div className="sort-bar primary-control-bar">
                    <div className="filter-and-count-group">
                        <span className="product-count">{filteredProducts.length} ITEMS</span>
                        
                        {/* Filter Toggle Button */}
                        <button 
                            className="filter-toggle-button"
                            onClick={handleFilterToggle}
                        >
                            
                            <span className="filter-toggle-text">
                                <FaChevronLeft size={16} style={{ margin: '0 8px 0 -8px' }}/>
                                {isFilterVisible ? 'HIDE FILTER' : 'SHOW FILTER'}
                            </span>
                            <span className="filter-toggle-text-mobile">
                                FILTER
                            </span>
                        </button>
                    </div>

                    <div className="vertical-divider"></div>

                    {/* Custom Dropdown Implementation */}
                    <div className="sort-dropdown-wrapper">
                        <div 
                            className="sort-selected-value" 
                            onClick={() => setIsSortDropdownOpen(prev => !prev)}
                        >
                            <span className="sort-label sort-selected-bold">
                                {currentSort}
                            </span>
                            <FaChevronLeft size={10} className={`sort-chevron ${isSortDropdownOpen ? 'open' : ''}`}/>
                        </div>

                        {isSortDropdownOpen && (
                            <div className="sort-dropdown-options">
                                {sortOptions.map(option => (
                                    <div 
                                        key={option}
                                        className={`sort-option ${currentSort === option ? 'selected' : ''}`}
                                        onClick={(e) => {
                                            // Stop propagation to prevent accidental closure of the dropdown
                                            e.stopPropagation(); 
                                            handleSortChange(option);
                                        }}
                                    >
                                        {currentSort === option && <span className="tick-icon"><FaCheck/></span>}
                                        <span className={currentSort === option ? 'sort-selected-bold' : ''}>
                                            {option}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
                
                {/* Product Sidebar and Grid Layout */}
                <div className={`listing-layout ${!isFilterVisible ? 'filters-hidden' : ''}`}>
                    
                    {/* Filter Sidebar Component - Renders if isFilterVisible is true */}
                    {isFilterVisible && (
                        <aside className="filters-sidebar">
                            <Filters 
                                filters={filters}
                                onFilterChange={handleFilterChange}
                            />
                        </aside>
                    )}
                    
                    {/* Product Grid */}
                    <section className={`products-section ${!isFilterVisible ? 'full-width' : ''}`}>
                        {loading && (
                            <div className="loading">
                                <div className="loading-spinner"></div>
                                Loading products...
                            </div>
                        )}
                        
                        {error && (
                            <div className="error">
                                {error}
                                <button onClick={retryFetch} className="retry-button">
                                    Retry
                                </button>
                            </div>
                        )}
                        
                        {!loading && !error && (
                            <div className="products-grid-container">
                                {filteredProducts.length === 0 ? (
                                    <div className="no-products">
                                        <h3>No products found</h3>
                                        <p>Try adjusting your filters or search terms</p>
                                    </div>
                                ) : (
                                    <div className="product-grid">
                                        {filteredProducts.map(product => (
                                            <ProductCard key={product.id} product={product} />
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </section>
                </div>

            </main>

            {/* Footer Component */}
            <Footer />
        </div>
    );
};

export default App;
