//NOTE AH: biomarker and hospital are both dummy json file, 
//         pls make it work for supabase later

import React, { useState, useRef, useEffect } from 'react';
import './AutoSearch.css';

export default function AutocompleteSearch({ 
    data = [], 
    onSelect = (item) => console.log('Selected:', item),
    placeholder = 'Search...',
    allowCustom = true,
    renderItem, 
    searchKeys = ['name'] 
    }) 
    
    {
        const [query, setQuery] = useState('');
        const [results, setResults] = useState([]);
        const [isOpen, setIsOpen] = useState(false);
        const [highlightedIndex, setHighlightedIndex] = useState(-1);
        const inputRef = useRef(null);
        const dropdownRef = useRef(null);

        const searchData = (searchQuery) => {
            if (!searchQuery.trim()) {
                setResults([]);
                return;
            }
            const lowerQuery = searchQuery.toLowerCase();
            const filtered = data.filter(item => searchKeys.some(key => 
            String(item[key] || '').toLowerCase().includes(lowerQuery)));
            setResults(filtered);
        };

        const handleInputChange = (e) => {
            const value = e.target.value;
            setQuery(value);
            searchData(value);
            setIsOpen(true);
            setHighlightedIndex(-1);
        };

        const handleItemClick = (item) => {
            setQuery(item.name || '');
            setIsOpen(false);
            onSelect(item);
        };

  

    return (
        <div className="autocomplete-container">
            <div className="search-wrapper">
                <div className="search-input-container">
                    <div className="search-icon" />
                        <input
                            ref={inputRef}
                            className="search-input"
                            placeholder={placeholder}
                            value={query}
                            onChange={handleInputChange}
                            onFocus={() => query && setIsOpen(true)}
                            autoComplete="off"
                        />
                    </div>

                    {isOpen && query && (
                    <div ref={dropdownRef} className="dropdown">
                        {results.map((item, index) => (
                            <div 
                                key={item.id || index}
                                className={`result-item ${highlightedIndex === index ? 'highlighted' : ''}`}
                                onClick={() => handleItemClick(item)}
                                onMouseEnter={() => setHighlightedIndex(index)}
                            >
                                {renderItem ? renderItem(item, index) : <span>{item.name}</span>}
                            </div>
                        ))}
            
                        {results.length === 0 && allowCustom && (
                            <div className="custom-option" onClick={() => handleItemClick({ name: query, isCustom: true })}>
                                <div className="custom-option-title">Add custom entry</div>
                                <div className="custom-option-subtitle">"{query}" not found</div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}