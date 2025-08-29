const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const app = express();
const PORT = process.env.PORT || 3000;

const USER_DETAILS = {
    full_name: "sai_krishna_reddy",
    birth_date: "26092004",
    email: "krishnareddy1604k@gmail.com",
    roll_number: "22BCE20126"
};

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));

function isNumeric(str) {
    return !isNaN(str) && !isNaN(parseFloat(str));
}

function isAlphabetic(str) {
    return /^[a-zA-Z]+$/.test(str);
}

function hasSpecialCharacters(str) {
    return /[^a-zA-Z0-9]/.test(str);
}

function processData(data) {
    const oddNumbers = [];
    const evenNumbers = [];
    const alphabets = [];
    const specialCharacters = [];
    let sum = 0;
    const alphabetChars = [];

    data.forEach(item => {
        const itemStr = String(item);
        
        if (isNumeric(itemStr)) {
            const num = parseInt(itemStr);
            sum += num;
            
            if (num % 2 === 0) {
                evenNumbers.push(itemStr);
            } else {
                oddNumbers.push(itemStr);
            }
        }
        else if (isAlphabetic(itemStr)) {
            alphabets.push(itemStr.toUpperCase());
            for (let char of itemStr) {
                alphabetChars.push(char.toLowerCase());
            }
        }
        else if (hasSpecialCharacters(itemStr)) {
            specialCharacters.push(itemStr);
            
            for (let char of itemStr) {
                if (/[a-zA-Z]/.test(char)) {
                    alphabetChars.push(char.toLowerCase());
                }
            }
        }
    });

    let concatString = '';
    const reversedChars = alphabetChars.reverse();
    
    reversedChars.forEach((char, index) => {
        if (index % 2 === 0) {
            concatString += char.toUpperCase();
        } else {
            concatString += char.toLowerCase();
        }
    });

    return {
        oddNumbers,
        evenNumbers,
        alphabets,
        specialCharacters,
        sum: sum.toString(),
        concatString
    };
}

app.post('/bfhl', (req, res) => {
    try {
        if (!req.body || !Array.isArray(req.body.data)) {
            return res.status(400).json({
                is_success: false,
                error: "Invalid input. Expected an array in 'data' field."
            });
        }

        const { data } = req.body;
        
        const result = processData(data);
        
        const response = {
            is_success: true,
            user_id: `${USER_DETAILS.full_name}_${USER_DETAILS.birth_date}`,
            email: USER_DETAILS.email,
            roll_number: USER_DETAILS.roll_number,
            odd_numbers: result.oddNumbers,
            even_numbers: result.evenNumbers,
            alphabets: result.alphabets,
            special_characters: result.specialCharacters,
            sum: result.sum,
            concat_string: result.concatString
        };

        res.status(200).json(response);
        
    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({
            is_success: false,
            error: "Internal server error"
        });
    }
});

app.get('/bfhl', (req, res) => {
    res.status(200).json({
        operation_code: 1
    });
});

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'API is running',
        timestamp: new Date().toISOString()
    });
});

app.use('*', (req, res) => {
    res.status(404).json({
        is_success: false,
        error: 'Endpoint not found'
    });
});

app.use((error, req, res, next) => {
    console.error('Unhandled error:', error);
    res.status(500).json({
        is_success: false,
        error: 'Internal server error'
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

module.exports = app;
