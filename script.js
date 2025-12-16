document.addEventListener('DOMContentLoaded', () => {
    const heightInput = document.getElementById('height-input');
    const calculateBtn = document.getElementById('calculate-btn');
    const totalUnitsDisplay = document.getElementById('total-units');
    const visualizationArea = document.getElementById('visualization-area');

   
    handleCalculation();

    calculateBtn.addEventListener('click', handleCalculation);
    
    
    heightInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleCalculation();
        }
    });

    function handleCalculation() {
        const inputValue = heightInput.value.trim();
        
        if (!inputValue) {
            alert('Please enter some numbers.');
            return;
        }

       
        const heights = inputValue.split(',')
            .map(str => parseInt(str.trim()))
            .filter(num => !isNaN(num) && num >= 0); 

        if (heights.length === 0) {
            alert('Invalid input. Please enter a list of non-negative integers separated by commas.');
            return;
        }

        const { totalWater, waterLevels } = calculateWater(heights);
        
        
        animateValue(totalUnitsDisplay, parseInt(totalUnitsDisplay.innerText), totalWater, 1000);
        
        renderVisualization(heights, waterLevels);
    }

    function calculateWater(heights) {
        const n = heights.length;
        if (n === 0) return { totalWater: 0, waterLevels: [] };

        const leftMax = new Array(n).fill(0);
        const rightMax = new Array(n).fill(0);
        const waterLevels = new Array(n).fill(0);

        leftMax[0] = heights[0];
        for (let i = 1; i < n; i++) {
            leftMax[i] = Math.max(leftMax[i - 1], heights[i]);
        }

        rightMax[n - 1] = heights[n - 1];
        for (let i = n - 2; i >= 0; i--) {
            rightMax[i] = Math.max(rightMax[i + 1], heights[i]);
        }

        let totalWater = 0;
        for (let i = 0; i < n; i++) {
           
            const level = Math.min(leftMax[i], rightMax[i]);
            const water = Math.max(0, level - heights[i]);
            totalWater += water;
            waterLevels[i] = water;
        }

        return { totalWater, waterLevels };
    }

    function renderVisualization(heights, waterLevels) {
        visualizationArea.innerHTML = ''; 

        const n = heights.length;
        const maxBlockHeight = Math.max(...heights);
        
        let maxVisualHeight = 0;
        for(let i=0; i<n; i++) {
            maxVisualHeight = Math.max(maxVisualHeight, heights[i] + waterLevels[i]);
        }
        
        
        const viewHeight = Math.max(maxVisualHeight, 5) + 1; 
        const viewWidth = n * 10 + (n + 1) * 2; 

        
        const svgNS = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(svgNS, "svg");
        
        
        
        const blockWidth = 40;
        const gap = 2;
        const totalWidth = n * (blockWidth + gap) + gap;
        const unitHeight = 30; 
        const totalHeight = (viewHeight + 1) * unitHeight;

        svg.setAttribute("viewBox", `0 0 ${totalWidth} ${totalHeight}`);
        svg.setAttribute("preserveAspectRatio", "xMidYMid meet");

       
        for (let i = 0; i < n; i++) {
            const x = gap + i * (blockWidth + gap);
            const h = heights[i];
            const w = waterLevels[i];

            
            if (h > 0) {
                const rect = document.createElementNS(svgNS, "rect");
                rect.setAttribute("x", x);
                
                rect.setAttribute("y", totalHeight - (h * unitHeight));
                rect.setAttribute("width", blockWidth);
                rect.setAttribute("height", h * unitHeight);
                rect.setAttribute("class", "block-rect");
                rect.setAttribute("rx", 4); 
                svg.appendChild(rect);
                
               
                const text = document.createElementNS(svgNS, "text");
                text.setAttribute("x", x + blockWidth / 2);
                text.setAttribute("y", totalHeight - (h * unitHeight) - 5);
                text.setAttribute("text-anchor", "middle");
                text.setAttribute("fill", "#94a3b8");
                text.setAttribute("font-size", "12");
                text.textContent = h;
                svg.appendChild(text);
            } else {
                 
                const text = document.createElementNS(svgNS, "text");
                text.setAttribute("x", x + blockWidth / 2);
                text.setAttribute("y", totalHeight - 5);
                text.setAttribute("text-anchor", "middle");
                text.setAttribute("fill", "#475569");
                text.setAttribute("font-size", "12");
                text.textContent = "0";
                svg.appendChild(text);
            }

            
            if (w > 0) {
                const waterRect = document.createElementNS(svgNS, "rect");
                waterRect.setAttribute("x", x);
                
                waterRect.setAttribute("y", totalHeight - ((h + w) * unitHeight));
                waterRect.setAttribute("width", blockWidth);
                waterRect.setAttribute("height", w * unitHeight);
                waterRect.setAttribute("class", "water-rect");
                svg.appendChild(waterRect);
            }
        }

        visualizationArea.appendChild(svg);
    }

    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = Math.floor(progress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
});
