const mongoose = require('mongoose');
mongoose.connect(`mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@job-portal-demo.vujsyqw.mongodb.net/?retryWrites=true&w=majority&appName=job-portal-demo`
)