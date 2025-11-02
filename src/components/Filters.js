import React, { Component } from 'react';
import './Filters.css'; 
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

const filterData = [
    { 
        id: 'idealFor', 
        title: 'IDEAL FOR', 
        options: [
            { id: 'men', label: 'Men' },
            { id: 'women', label: 'Women' },
            { id: 'babyKids', label: 'Baby & Kids' }
        ] 
    },
    { id: 'occasion', title: 'OCCASION', options: [] },
    { id: 'work', title: 'WORK', options: [] },
    { id: 'fabric', title: 'FABRIC', options: [] },
    { id: 'segment', title: 'SEGMENT', options: [] },
    { id: 'suitableFor', title: 'SUITABLE FOR', options: [] },
    { id: 'rawMaterials', title: 'RAW MATERIALS', options: [] },
    { id: 'pattern', title: 'PATTERN', options: [] },
];

class Filters extends Component {
    constructor(props) {
        super(props);
        this.state = {
            openSections: { idealFor: true },
            checkedFilters: {},
        };
    }

    toggleSection = (id) => {
        this.setState(prevState => ({
            openSections: { 
                ...prevState.openSections, 
                [id]: !prevState.openSections[id] 
            }
        }));
    }

    handleCheckboxChange = (sectionId, optionId, optionLabel) => {
        this.setState(prevState => {
            const newCheckedFilters = {
                ...prevState.checkedFilters,
                [optionId]: !prevState.checkedFilters[optionId]
            };
            
            return { checkedFilters: newCheckedFilters };
        }, () => {
            // Notify parent component about filter changes
            this.updateParentFilters(sectionId, optionId, optionLabel);
        });
    }

    updateParentFilters = (sectionId, optionId, optionLabel) => {
        const { checkedFilters } = this.state;
        const { onFilterChange, filters } = this.props;
        
        if (sectionId === 'idealFor') {
            const newFilters = { ...filters };
            
            if (checkedFilters[optionId]) {
                // If checkbox is being checked
                if (optionId === 'men') {
                    newFilters.idealFor = 'Men';
                } else if (optionId === 'women') {
                    newFilters.idealFor = 'Women';
                } else if (optionId === 'babyKids') {
                    newFilters.idealFor = 'Baby & Kids';
                }
            } else {
                // If checkbox is being unchecked
                newFilters.idealFor = 'All';
            }
            
            onFilterChange(newFilters);
        }
    }

    handleUnselectAll = (sectionId) => {
        if (sectionId === 'idealFor') {
            const { checkedFilters } = this.state;
            const newChecked = { ...checkedFilters };
            
            filterData.find(f => f.id === sectionId).options.forEach(option => {
                delete newChecked[option.id];
            });
            
            this.setState({ checkedFilters: newChecked }, () => {
                // Notify parent that all idealFor filters are cleared
                const { onFilterChange, filters } = this.props;
                onFilterChange({
                    ...filters,
                    idealFor: 'All'
                });
            });
        }
    }

    handleCustomizableChange = () => {
        // Handle customizable filter if needed
        console.log("Customizable filter toggled");
    }

    renderFilterSection = (filter) => {
        const { openSections, checkedFilters } = this.state;
        const isOpen = openSections[filter.id];
        const hasOptions = filter.options && filter.options.length > 0;
        
        return (
            <div key={filter.id} className="filter-section">
                <div 
                    className="filter-header" 
                    onClick={() => this.toggleSection(filter.id)}
                >
                    <div className="filter-title-group">
                        <span className="filter-title">{filter.title}</span>
                        <span className="filter-all">All</span>
                    </div>
                    <span className="toggle-icon">
                        {isOpen ? <FaChevronUp size={16} /> : <FaChevronDown size={16} />}
                    </span>
                </div>

                {isOpen && (
                    <div className="filter-body">
                        {filter.id === 'idealFor' && (
                            <div className="filter-action">
                                <span 
                                    className="unselect-all" 
                                    onClick={() => this.handleUnselectAll(filter.id)}
                                >
                                    Unselect all
                                </span>
                            </div>
                        )}
                        
                        {hasOptions ? (
                            filter.options.map(option => (
                                <label key={option.id} className="filter-option-label">
                                    <input
                                        type="checkbox"
                                        checked={!!checkedFilters[option.id]}
                                        onChange={() => this.handleCheckboxChange(filter.id, option.id, option.label)}
                                    />
                                    <span className="checkbox-text">{option.label}</span>
                                </label>
                            ))
                        ) : (
                            <div className="filter-all-placeholder"></div>
                        )}
                    </div>
                )}
            </div>
        );
    }

    render() {
        return (
            <div className="filter-sidebar">
                {/* Top Customizable Checkbox (Separate) */}
                <div className="customizable-checkbox">
                    <label className="filter-option-label">
                        <input 
                            type="checkbox" 
                            onChange={this.handleCustomizableChange}
                        />
                        <span className="checkbox-text">CUSTOMIZABLE</span>
                    </label>
                </div>
                
                {/* Render all filter sections */}
                {filterData.map(this.renderFilterSection)}
            </div>
        );
    }
}

export default Filters;