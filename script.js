document.addEventListener('DOMContentLoaded', () => {
    // Color variables mapping to match CSS
    const themes = {
        flex: { accent: '#6366f1', glow: 'rgba(99, 102, 241, 0.4)' },
        grid: { accent: '#3b82f6', glow: 'rgba(59, 130, 246, 0.4)' },
        position: { accent: '#ec4899', glow: 'rgba(236, 72, 153, 0.4)' },
        media: { accent: '#10b981', glow: 'rgba(16, 185, 129, 0.4)' }
    };

    // ==========================================================================
    // TAB NAVIGATION
    // ==========================================================================
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            
            // Remove active classes
            tabButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active classes
            btn.classList.add('active');
            const targetContent = document.getElementById(`tab-${tabId}`);
            if (targetContent) {
                targetContent.classList.add('active');
            }
            
            // Update Accent Colors globally in CSS variables
            const theme = themes[tabId];
            if (theme) {
                document.documentElement.style.setProperty('--active-accent', theme.accent);
                document.documentElement.style.setProperty('--active-glow', theme.glow);
            }
        });
    });


    // ==========================================================================
    // FLEXBOX PLAYGROUND
    // ==========================================================================
    const flexSandbox = document.getElementById('flex-sandbox');
    const flexCode = document.getElementById('flex-code');
    const flexDirSelect = document.getElementById('flex-direction');
    const flexWrapSelect = document.getElementById('flex-wrap');
    const justifySelect = document.getElementById('justify-content');
    const alignSelect = document.getElementById('align-items');
    const flexGapInput = document.getElementById('flex-gap');
    const flexGapVal = document.getElementById('flex-gap-val');
    const flexRandomSizes = document.getElementById('flex-random-sizes');
    const flexAddItemBtn = document.getElementById('flex-add-item-btn');
    const flexRemoveItemBtn = document.getElementById('flex-remove-item-btn');

    // Flex Item Editor Elements
    const flexItemEditor = document.getElementById('flex-item-editor');
    const flexItemIdDisplay = document.getElementById('flex-item-id-display');
    const flexItemAlignSelect = document.getElementById('flex-item-align-self');
    const flexItemGrowInput = document.getElementById('flex-item-grow');
    const flexItemGrowVal = document.getElementById('flex-item-grow-val');
    const flexItemShrinkInput = document.getElementById('flex-item-shrink');
    const flexItemShrinkVal = document.getElementById('flex-item-shrink-val');
    const flexItemBasisSelect = document.getElementById('flex-item-basis');
    const flexCloseEditor = document.getElementById('flex-close-editor');

    let selectedFlexItem = null;

    // Default dimensions for flex items if randomized sizes is checked
    const flexItemSizes = [
        { w: '80px', h: '80px' },
        { w: '110px', h: '60px' },
        { w: '90px', h: '100px' },
        { w: '120px', h: '70px' },
        { w: '70px', h: '90px' }
    ];

    function updateFlexContainer() {
        const dir = flexDirSelect.value;
        const wrap = flexWrapSelect.value;
        const justify = justifySelect.value;
        const align = alignSelect.value;
        const gap = flexGapInput.value + 'px';

        flexGapVal.textContent = gap;

        // Apply styles
        flexSandbox.style.flexDirection = dir;
        flexSandbox.style.flexWrap = wrap;
        flexSandbox.style.justifyContent = justify;
        flexSandbox.style.alignItems = align;
        flexSandbox.style.gap = gap;

        generateFlexCSS();
    }

    function generateFlexCSS() {
        const dir = flexDirSelect.value;
        const wrap = flexWrapSelect.value;
        const justify = justifySelect.value;
        const align = alignSelect.value;
        const gap = flexGapInput.value + 'px';

        let css = `<span class="code-selector">.flex-container</span> {\n`;
        css += `  <span class="code-property">display</span>: <span class="code-value">flex</span>;\n`;
        if (dir !== 'row') css += `  <span class="code-property">flex-direction</span>: <span class="code-value">${dir}</span>;\n`;
        if (wrap !== 'nowrap') css += `  <span class="code-property">flex-wrap</span>: <span class="code-value">${wrap}</span>;\n`;
        if (justify !== 'flex-start') css += `  <span class="code-property">justify-content</span>: <span class="code-value">${justify}</span>;\n`;
        if (align !== 'stretch') css += `  <span class="code-property">align-items</span>: <span class="code-value">${align}</span>;\n`;
        if (gap !== '0px') css += `  <span class="code-property">gap</span>: <span class="code-value">${gap}</span>;\n`;
        css += `}\n\n`;

        // Check if any items have custom override CSS styles
        const items = flexSandbox.querySelectorAll('.sandbox-item');
        items.forEach((item, index) => {
            const idx = index + 1;
            const alignSelf = item.style.alignSelf;
            const grow = item.style.flexGrow;
            const shrink = item.style.flexShrink;
            const basis = item.style.flexBasis;

            let itemCSS = '';
            if (alignSelf && alignSelf !== 'auto') itemCSS += `  <span class="code-property">align-self</span>: <span class="code-value">${alignSelf}</span>;\n`;
            if (grow && grow !== '0') itemCSS += `  <span class="code-property">flex-grow</span>: <span class="code-value">${grow}</span>;\n`;
            if (shrink && shrink !== '1' && shrink !== '') itemCSS += `  <span class="code-property">flex-shrink</span>: <span class="code-value">${shrink}</span>;\n`;
            if (basis && basis !== 'auto') itemCSS += `  <span class="code-property">flex-basis</span>: <span class="code-value">${basis}</span>;\n`;

            if (itemCSS) {
                css += `<span class="code-selector">.flex-item:nth-child(${idx})</span> {\n${itemCSS}}\n\n`;
            }
        });

        flexCode.innerHTML = css.trim();
    }

    function applyRandomSizes() {
        const items = flexSandbox.querySelectorAll('.sandbox-item');
        items.forEach((item, index) => {
            if (flexRandomSizes.checked) {
                const size = flexItemSizes[index % flexItemSizes.length];
                item.style.width = size.w;
                item.style.height = size.h;
            } else {
                item.style.width = '';
                item.style.height = '';
            }
        });
    }

    function setupFlexItemClickHandlers() {
        const items = flexSandbox.querySelectorAll('.sandbox-item');
        items.forEach(item => {
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                
                // Clear selection
                items.forEach(i => i.classList.remove('selected'));
                
                selectedFlexItem = item;
                item.classList.add('selected');
                
                const idx = item.getAttribute('data-index');
                flexItemIdDisplay.textContent = `#${idx}`;
                
                // Load item properties into form inputs
                flexItemAlignSelect.value = item.style.alignSelf || 'auto';
                
                const grow = item.style.flexGrow || '0';
                flexItemGrowInput.value = grow;
                flexItemGrowVal.textContent = grow;

                const shrink = item.style.flexShrink || '1';
                flexItemShrinkInput.value = shrink;
                flexItemShrinkVal.textContent = shrink;

                flexItemBasisSelect.value = item.style.flexBasis || 'auto';
                
                flexItemEditor.classList.add('active');
            });
        });
    }

    // Flex container listeners
    flexDirSelect.addEventListener('change', updateFlexContainer);
    flexWrapSelect.addEventListener('change', updateFlexContainer);
    justifySelect.addEventListener('change', updateFlexContainer);
    alignSelect.addEventListener('change', updateFlexContainer);
    flexGapInput.addEventListener('input', updateFlexContainer);
    flexRandomSizes.addEventListener('change', () => {
        applyRandomSizes();
        generateFlexCSS();
    });

    // Add and remove items
    flexAddItemBtn.addEventListener('click', () => {
        const items = flexSandbox.querySelectorAll('.sandbox-item');
        const nextIndex = items.length + 1;
        
        const newItem = document.createElement('div');
        newItem.className = 'sandbox-item';
        newItem.setAttribute('data-index', nextIndex);
        newItem.innerHTML = `<span class="item-label">${nextIndex}</span><span class="item-subtext"></span>`;
        
        flexSandbox.appendChild(newItem);
        
        applyRandomSizes();
        setupFlexItemClickHandlers();
        updateFlexContainer();
    });

    flexRemoveItemBtn.addEventListener('click', () => {
        const items = flexSandbox.querySelectorAll('.sandbox-item');
        if (items.length > 1) {
            const lastItem = items[items.length - 1];
            if (selectedFlexItem === lastItem) {
                selectedFlexItem = null;
                flexItemEditor.classList.remove('active');
            }
            flexSandbox.removeChild(lastItem);
            applyRandomSizes();
            updateFlexContainer();
        }
    });

    // Flex item editor listeners
    flexItemAlignSelect.addEventListener('change', () => {
        if (selectedFlexItem) {
            selectedFlexItem.style.alignSelf = flexItemAlignSelect.value;
            selectedFlexItem.querySelector('.item-subtext').textContent = 
                flexItemAlignSelect.value !== 'auto' ? `self: ${flexItemAlignSelect.value}` : '';
            generateFlexCSS();
        }
    });

    flexItemGrowInput.addEventListener('input', () => {
        if (selectedFlexItem) {
            const val = flexItemGrowInput.value;
            flexItemGrowVal.textContent = val;
            selectedFlexItem.style.flexGrow = val;
            
            // Build subtext labels
            let sub = '';
            if (val !== '0') sub += `grow: ${val} `;
            if (selectedFlexItem.style.flexShrink && selectedFlexItem.style.flexShrink !== '1') sub += `shrink: ${selectedFlexItem.style.flexShrink}`;
            selectedFlexItem.querySelector('.item-subtext').textContent = sub.trim();
            generateFlexCSS();
        }
    });

    flexItemShrinkInput.addEventListener('input', () => {
        if (selectedFlexItem) {
            const val = flexItemShrinkInput.value;
            flexItemShrinkVal.textContent = val;
            selectedFlexItem.style.flexShrink = val;
            
            let sub = '';
            if (selectedFlexItem.style.flexGrow && selectedFlexItem.style.flexGrow !== '0') sub += `grow: ${selectedFlexItem.style.flexGrow} `;
            if (val !== '1') sub += `shrink: ${val}`;
            selectedFlexItem.querySelector('.item-subtext').textContent = sub.trim();
            generateFlexCSS();
        }
    });

    flexItemBasisSelect.addEventListener('change', () => {
        if (selectedFlexItem) {
            selectedFlexItem.style.flexBasis = flexItemBasisSelect.value;
            generateFlexCSS();
        }
    });

    flexCloseEditor.addEventListener('click', () => {
        if (selectedFlexItem) {
            selectedFlexItem.classList.remove('selected');
            selectedFlexItem = null;
        }
        flexItemEditor.classList.remove('active');
    });

    // Close item editor when clicking sandbox background
    flexSandbox.addEventListener('click', () => {
        if (selectedFlexItem) {
            selectedFlexItem.classList.remove('selected');
            selectedFlexItem = null;
        }
        flexItemEditor.classList.remove('active');
    });

    // Initial setup
    updateFlexContainer();
    setupFlexItemClickHandlers();


    // ==========================================================================
    // GRID PLAYGROUND
    // ==========================================================================
    const gridSandbox = document.getElementById('grid-sandbox');
    const gridCode = document.getElementById('grid-code');
    const gridColsSelect = document.getElementById('grid-cols');
    const gridRowsSelect = document.getElementById('grid-rows');
    const gridGapInput = document.getElementById('grid-gap');
    const gridGapVal = document.getElementById('grid-gap-val');
    const gridJustifySelect = document.getElementById('grid-justify-items');
    const gridAlignSelect = document.getElementById('grid-align-items');
    const gridAddItemBtn = document.getElementById('grid-add-item-btn');
    const gridRemoveItemBtn = document.getElementById('grid-remove-item-btn');

    // Grid Item Editor Elements
    const gridItemEditor = document.getElementById('grid-item-editor');
    const gridItemIdDisplay = document.getElementById('grid-item-id-display');
    const gridItemColSelect = document.getElementById('grid-item-col-span');
    const gridItemRowSelect = document.getElementById('grid-item-row-span');
    const gridItemJustifySelect = document.getElementById('grid-item-justify-self');
    const gridItemAlignSelect = document.getElementById('grid-item-align-self');
    const gridCloseEditor = document.getElementById('grid-close-editor');

    let selectedGridItem = null;

    function updateGridContainer() {
        const cols = gridColsSelect.value;
        const rows = gridRowsSelect.value;
        const gap = gridGapInput.value + 'px';
        const justify = gridJustifySelect.value;
        const align = gridAlignSelect.value;

        gridGapVal.textContent = gap;

        // Apply grid attributes
        gridSandbox.style.gridTemplateColumns = cols;
        gridSandbox.style.gridTemplateRows = rows;
        gridSandbox.style.gap = gap;
        gridSandbox.style.justifyItems = justify;
        gridSandbox.style.alignItems = align;

        generateGridCSS();
    }

    function generateGridCSS() {
        const cols = gridColsSelect.value;
        const rows = gridRowsSelect.value;
        const gap = gridGapInput.value + 'px';
        const justify = gridJustifySelect.value;
        const align = gridAlignSelect.value;

        let css = `<span class="code-selector">.grid-container</span> {\n`;
        css += `  <span class="code-property">display</span>: <span class="code-value">grid</span>;\n`;
        css += `  <span class="code-property">grid-template-columns</span>: <span class="code-value">${cols}</span>;\n`;
        if (rows !== 'auto') css += `  <span class="code-property">grid-template-rows</span>: <span class="code-value">${rows}</span>;\n`;
        if (gap !== '0px') css += `  <span class="code-property">gap</span>: <span class="code-value">${gap}</span>;\n`;
        if (justify !== 'stretch') css += `  <span class="code-property">justify-items</span>: <span class="code-value">${justify}</span>;\n`;
        if (align !== 'stretch') css += `  <span class="code-property">align-items</span>: <span class="code-value">${align}</span>;\n`;
        css += `}\n\n`;

        // Item styles
        const items = gridSandbox.querySelectorAll('.sandbox-item');
        items.forEach((item, index) => {
            const idx = index + 1;
            const gridCol = item.style.gridColumn;
            const gridRow = item.style.gridRow;
            const justSelf = item.style.justifySelf;
            const alSelf = item.style.alignSelf;

            let itemCSS = '';
            if (gridCol && gridCol !== 'auto') itemCSS += `  <span class="code-property">grid-column</span>: <span class="code-value">${gridCol}</span>;\n`;
            if (gridRow && gridRow !== 'auto') itemCSS += `  <span class="code-property">grid-row</span>: <span class="code-value">${gridRow}</span>;\n`;
            if (justSelf && justSelf !== 'auto') itemCSS += `  <span class="code-property">justify-self</span>: <span class="code-value">${justSelf}</span>;\n`;
            if (alSelf && alSelf !== 'auto') itemCSS += `  <span class="code-property">align-self</span>: <span class="code-value">${alSelf}</span>;\n`;

            if (itemCSS) {
                css += `<span class="code-selector">.grid-item:nth-child(${idx})</span> {\n${itemCSS}}\n\n`;
            }
        });

        gridCode.innerHTML = css.trim();
    }

    function setupGridItemClickHandlers() {
        const items = gridSandbox.querySelectorAll('.sandbox-item');
        items.forEach(item => {
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                
                // Clear selection
                items.forEach(i => i.classList.remove('selected'));
                
                selectedGridItem = item;
                item.classList.add('selected');
                
                const idx = item.getAttribute('data-index');
                gridItemIdDisplay.textContent = `#${idx}`;
                
                // Load property states
                gridItemColSelect.value = item.style.gridColumn || 'auto';
                gridItemRowSelect.value = item.style.gridRow || 'auto';
                gridItemJustifySelect.value = item.style.justifySelf || 'auto';
                gridItemAlignSelect.value = item.style.alignSelf || 'auto';
                
                gridItemEditor.classList.add('active');
            });
        });
    }

    // Grid container action listeners
    gridColsSelect.addEventListener('change', updateGridContainer);
    gridRowsSelect.addEventListener('change', updateGridContainer);
    gridGapInput.addEventListener('input', updateGridContainer);
    gridJustifySelect.addEventListener('change', updateGridContainer);
    gridAlignSelect.addEventListener('change', updateGridContainer);

    gridAddItemBtn.addEventListener('click', () => {
        const items = gridSandbox.querySelectorAll('.sandbox-item');
        const nextIndex = items.length + 1;
        
        const newItem = document.createElement('div');
        newItem.className = 'sandbox-item';
        newItem.setAttribute('data-index', nextIndex);
        newItem.innerHTML = `<span class="item-label">${nextIndex}</span><span class="item-subtext"></span>`;
        
        gridSandbox.appendChild(newItem);
        
        setupGridItemClickHandlers();
        updateGridContainer();
    });

    gridRemoveItemBtn.addEventListener('click', () => {
        const items = gridSandbox.querySelectorAll('.sandbox-item');
        if (items.length > 1) {
            const lastItem = items[items.length - 1];
            if (selectedGridItem === lastItem) {
                selectedGridItem = null;
                gridItemEditor.classList.remove('active');
            }
            gridSandbox.removeChild(lastItem);
            updateGridContainer();
        }
    });

    // Grid item editor controls
    gridItemColSelect.addEventListener('change', () => {
        if (selectedGridItem) {
            selectedGridItem.style.gridColumn = gridItemColSelect.value;
            updateGridItemSubtext(selectedGridItem);
            generateGridCSS();
        }
    });

    gridItemRowSelect.addEventListener('change', () => {
        if (selectedGridItem) {
            selectedGridItem.style.gridRow = gridItemRowSelect.value;
            updateGridItemSubtext(selectedGridItem);
            generateGridCSS();
        }
    });

    gridItemJustifySelect.addEventListener('change', () => {
        if (selectedGridItem) {
            selectedGridItem.style.justifySelf = gridItemJustifySelect.value;
            updateGridItemSubtext(selectedGridItem);
            generateGridCSS();
        }
    });

    gridItemAlignSelect.addEventListener('change', () => {
        if (selectedGridItem) {
            selectedGridItem.style.alignSelf = gridItemAlignSelect.value;
            updateGridItemSubtext(selectedGridItem);
            generateGridCSS();
        }
    });

    function updateGridItemSubtext(item) {
        let label = '';
        const col = item.style.gridColumn;
        const row = item.style.gridRow;
        
        if (col && col !== 'auto') label += `col: ${col.replace('span ', 'sp')}`;
        if (row && row !== 'auto') label += `${label ? ' | ' : ''}row: ${row.replace('span ', 'sp')}`;
        
        item.querySelector('.item-subtext').textContent = label;
    }

    gridCloseEditor.addEventListener('click', () => {
        if (selectedGridItem) {
            selectedGridItem.classList.remove('selected');
            selectedGridItem = null;
        }
        gridItemEditor.classList.remove('active');
    });

    gridSandbox.addEventListener('click', () => {
        if (selectedGridItem) {
            selectedGridItem.classList.remove('selected');
            selectedGridItem = null;
        }
        gridItemEditor.classList.remove('active');
    });

    updateGridContainer();
    setupGridItemClickHandlers();


    // ==========================================================================
    // POSITIONING PLAYGROUND
    // ==========================================================================
    const posTypeSelect = document.getElementById('pos-type');
    const posTarget = document.getElementById('pos-target-box');
    const posContainer = document.getElementById('pos-container');
    const posExplanationNote = document.getElementById('pos-explanation-note');
    const originMarker = document.getElementById('origin-marker');
    const posCode = document.getElementById('pos-code');

    // Toggles and groups
    const offsets = ['top', 'left', 'right', 'bottom'];
    const offsetControls = {};

    offsets.forEach(side => {
        offsetControls[side] = {
            toggle: document.getElementById(`pos-${side}-toggle`),
            group: document.getElementById(`pos-${side}-slider-group`),
            input: document.getElementById(`pos-${side}`),
            val: document.getElementById(`pos-${side}-val`)
        };

        // Input range sliders updates
        offsetControls[side].input.addEventListener('input', () => {
            const value = offsetControls[side].input.value + 'px';
            offsetControls[side].val.textContent = value;
            updatePositioning();
        });

        // Toggles show or hide slider groups
        offsetControls[side].toggle.addEventListener('change', () => {
            if (offsetControls[side].toggle.checked) {
                offsetControls[side].group.style.display = 'block';
            } else {
                offsetControls[side].group.style.display = 'none';
                posTarget.style[side] = ''; // Clear inline styles if disabled
            }
            updatePositioning();
        });
    });

    const positioningDescriptions = {
        static: '<strong>static</strong>: (Default) The element is placed in the normal document layout flow. Offset offsets properties (top, left, etc.) have <em>no effect</em> on it.',
        relative: '<strong>relative</strong>: The element is positioned according to the normal document flow, and then shifted offset coordinates relative to its <em>original location</em>. Other siblings do not move to fill gaps.',
        absolute: '<strong>absolute</strong>: The element is removed from the normal document flow, creating no gap. It is positioned relative to its <em>closest positioned ancestor</em> (the dashed container, which is positioned relative).',
        fixed: '<strong>fixed</strong>: Removed from the normal document flow. Positioned relative to the viewport. It will stay in the exact same spot even if you scroll the page or container!',
        sticky: '<strong>sticky</strong>: The element is treated as relative until it crosses a specific scroll threshold in its scroll container (scroll down in the box to see), where it behaves like fixed, docking to the container edge!'
    };

    function updatePositioning() {
        const posType = posTypeSelect.value;
        
        // Update explanation text
        posExplanationNote.innerHTML = positioningDescriptions[posType];

        // Apply position attribute
        posTarget.style.position = posType;

        // Apply checked offsets
        offsets.forEach(side => {
            const ctrl = offsetControls[side];
            if (ctrl.toggle.checked) {
                posTarget.style[side] = ctrl.input.value + 'px';
            } else {
                posTarget.style[side] = '';
            }
        });

        // Show/hide origin dot helper for relative/absolute positioning
        if (posType === 'relative' || posType === 'absolute') {
            originMarker.style.display = 'block';
            
            // Positioning absolute references parent box. Relative references original box slot.
            if (posType === 'relative') {
                // Pin relative origin dot to where Box 1 ends (or target box naturally starts)
                originMarker.style.left = '20px';
                originMarker.style.top = '116px'; // Approximated natural offset
            } else {
                // Absolute origin points to 0,0 of containing parent
                originMarker.style.left = '0px';
                originMarker.style.top = '0px';
            }
        } else {
            originMarker.style.display = 'none';
        }

        generatePositioningCSS();
    }

    function generatePositioningCSS() {
        const posType = posTypeSelect.value;
        let css = `<span class="code-selector">.parent-container</span> {\n`;
        css += `  <span class="code-property">position</span>: <span class="code-value">relative</span>; <span class="code-comment">/* Ancestor reference */</span>\n`;
        css += `}\n\n`;

        css += `<span class="code-selector">.target-box</span> {\n`;
        css += `  <span class="code-property">position</span>: <span class="code-value">${posType}</span>;\n`;
        
        offsets.forEach(side => {
            const ctrl = offsetControls[side];
            if (ctrl.toggle.checked) {
                css += `  <span class="code-property">${side}</span>: <span class="code-value">${ctrl.input.value}px</span>;\n`;
            }
        });

        css += `}`;

        posCode.innerHTML = css;
    }

    posTypeSelect.addEventListener('change', updatePositioning);
    
    // Initialize Positioning layout
    updatePositioning();


    // ==========================================================================
    // MEDIA QUERIES CONTROLLER
    // ==========================================================================
    const devSlider = document.getElementById('device-width-slider');
    const devWidthVal = document.getElementById('device-width-val');
    const devViewport = document.getElementById('device-viewport');
    const simDimensions = document.getElementById('simulated-pixel-dimension');
    const mqBadge = document.getElementById('mq-badge');
    const mqCode = document.getElementById('mq-code');

    // Inspector rules items
    const ruleMobile = document.getElementById('rule-mq-mobile');
    const ruleTablet = document.getElementById('rule-mq-tablet');
    const ruleDesktop = document.getElementById('rule-mq-desktop');

    // Preset buttons
    const presetMobile = document.getElementById('preset-mobile');
    const presetTablet = document.getElementById('preset-tablet');
    const presetDesktop = document.getElementById('preset-desktop');

    function updateSimulatedScreen(width) {
        // Limit display
        devWidthVal.textContent = width + 'px';
        devViewport.style.width = width + 'px';
        
        // Approximate heights inside mockup
        const height = 314;
        simDimensions.textContent = `${width} × ${height}px`;

        // Reset device sizing classes
        devViewport.classList.remove('sim-mobile', 'sim-tablet');

        // Reset active sidebar highlights
        ruleMobile.classList.remove('active');
        ruleTablet.classList.remove('active');
        ruleDesktop.classList.remove('active');

        // Apply media breakpoints
        if (width <= 500) {
            devViewport.classList.add('sim-mobile');
            ruleMobile.classList.add('active');
            mqBadge.textContent = 'Active Breakpoint: Mobile';
            mqBadge.style.color = '#f43f5e';
            mqBadge.style.borderColor = '#f43f5e';
            mqBadge.style.boxShadow = '0 0 10px rgba(244, 63, 94, 0.1)';
        } else if (width <= 768) {
            devViewport.classList.add('sim-tablet');
            ruleTablet.classList.add('active');
            mqBadge.textContent = 'Active Breakpoint: Tablet';
            mqBadge.style.color = '#3b82f6';
            mqBadge.style.borderColor = '#3b82f6';
            mqBadge.style.boxShadow = '0 0 10px rgba(59, 130, 246, 0.1)';
        } else {
            ruleDesktop.classList.add('active');
            mqBadge.textContent = 'Active Breakpoint: Desktop';
            mqBadge.style.color = '#10b981';
            mqBadge.style.borderColor = '#10b981';
            mqBadge.style.boxShadow = '0 0 10px rgba(16, 185, 129, 0.1)';
        }

        generateMQCSSSnippet(width);
    }

    function generateMQCSSSnippet(width) {
        let css = `<span class="code-comment">/* --- Media Query Inspector --- */</span>\n`;
        
        // Base Styling Rules
        css += `<span class="code-selector">.sim-main-container</span> {\n`;
        css += `  <span class="code-property">display</span>: <span class="code-value">grid</span>;\n`;
        css += `  <span class="code-property">grid-template-columns</span>: <span class="code-value">180px 1fr</span>; <span class="code-comment">/* Desktop layout */</span>\n`;
        css += `}\n\n`;

        css += `<span class="code-selector">.sim-nav</span> {\n`;
        css += `  <span class="code-property">display</span>: <span class="code-value">flex</span>;\n`;
        css += `}\n\n`;

        // If mobile active, show mobile media rule
        if (width <= 500) {
            css += `<span class="code-keyword">@media</span> (<span class="code-property">max-width</span>: <span class="code-value">500px</span>) {\n`;
            css += `  <span class="code-comment">/* Mobile viewport rule matches and overrides desktop: */</span>\n`;
            css += `  <span class="code-selector">.sim-main-container</span> {\n`;
            css += `    <span class="code-property">grid-template-columns</span>: <span class="code-value">1fr</span>; <span class="code-comment">/* Single col stacks sidebar */</span>\n`;
            css += `  }\n`;
            css += `  <span class="code-selector">.sim-sidebar</span> {\n`;
            css += `    <span class="code-property">display</span>: <span class="code-value">none</span>; <span class="code-comment">/* Hides vertical sidebar options */</span>\n`;
            css += `  }\n`;
            css += `  <span class="code-selector">.sim-nav</span> {\n`;
            css += `    <span class="code-property">display</span>: <span class="code-value">none</span>; <span class="code-comment">/* Collapse desktop nav to hamburger */</span>\n`;
            css += `  }\n`;
            css += `  <span class="code-selector">.sim-menu-toggle</span> {\n`;
            css += `    <span class="code-property">display</span>: <span class="code-value">block</span>; <span class="code-comment">/* Reveal hamburger click */</span>\n`;
            css += `  }\n`;
            css += `  <span class="code-selector">.sim-grid-cards</span> {\n`;
            css += `    <span class="code-property">grid-template-columns</span>: <span class="code-value">1fr</span>; <span class="code-comment">/* Cards stack vertically */</span>\n`;
            css += `  }\n`;
            css += `}`;
        } else if (width <= 768) {
            css += `<span class="code-keyword">@media</span> (<span class="code-property">max-width</span>: <span class="code-value">768px</span>) {\n`;
            css += `  <span class="code-comment">/* Tablet viewport rule matches: */</span>\n`;
            css += `  <span class="code-selector">.sim-main-container</span> {\n`;
            css += `    <span class="code-property">grid-template-columns</span>: <span class="code-value">1fr</span>; <span class="code-comment">/* Vertically stacks sidebar &amp; cards */</span>\n`;
            css += `  }\n`;
            css += `  <span class="code-selector">.sim-sidebar</span> {\n`;
            css += `    <span class="code-property">flex-direction</span>: <span class="code-value">row</span>; <span class="code-comment">/* Layout sidebar horizontally like menu bar */</span>\n`;
            css += `    <span class="code-property">gap</span>: <span class="code-value">0.75rem</span>;\n`;
            css += `  }\n`;
            css += `}`;
        } else {
            css += `<span class="code-comment">/* Current width is &gt; 768px. No media queries currently override the default grid settings. */</span>`;
        }

        mqCode.innerHTML = css;
    }

    devSlider.addEventListener('input', () => {
        const width = parseInt(devSlider.value);
        updateSimulatedScreen(width);
        
        // Highlight active preset button if width matches exactly
        presetMobile.classList.toggle('active', width === 400);
        presetTablet.classList.toggle('active', width === 650);
        presetDesktop.classList.toggle('active', width === 800);
    });

    // Preset button click triggers
    const presetBtns = [
        { btn: presetMobile, width: 400 },
        { btn: presetTablet, width: 650 },
        { btn: presetDesktop, width: 800 }
    ];

    presetBtns.forEach(p => {
        p.btn.addEventListener('click', () => {
            presetBtns.forEach(x => x.btn.classList.remove('active'));
            p.btn.classList.add('active');
            
            devSlider.value = p.width;
            updateSimulatedScreen(p.width);
        });
    });

    // Initialize media query display
    updateSimulatedScreen(800);


    // ==========================================================================
    // COPY CODE UTILITY
    // ==========================================================================
    const copyButtons = document.querySelectorAll('.copy-btn');
    
    copyButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const codeEl = document.getElementById(targetId);
            
            if (codeEl) {
                // Copy text ignoring HTML elements (or get textContent)
                const textToCopy = codeEl.textContent;
                
                navigator.clipboard.writeText(textToCopy).then(() => {
                    const originalText = btn.innerHTML;
                    btn.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Copied!`;
                    btn.classList.add('copied');
                    
                    setTimeout(() => {
                        btn.innerHTML = originalText;
                        btn.classList.remove('copied');
                    }, 2000);
                }).catch(err => {
                    console.error('Failed to copy text: ', err);
                });
            }
        });
    });

});
