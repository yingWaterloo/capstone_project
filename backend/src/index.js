const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@as-integrations/express5');

const typeDefs = require('./graphql/typeDefs');
const resolvers = require('./graphql/resolvers');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5002;

app.get('/', (req, res) => {
  res.send('Backend is running');
});

async function startServer() {
  try {
    console.log('MONGO_URI:', process.env.MONGO_URI);

    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    const server = new ApolloServer({
      typeDefs,
      resolvers
    });

    await server.start();

    app.use(
      '/graphql',
      expressMiddleware(server, {
        context: async ({ req }) => ({
          token: req.headers.authorization || ''
        })
      })
    );

    app.listen(PORT, () => {
      console.log(`Backend running on http://localhost:${PORT}/`);
      console.log(`GraphQL endpoint: http://localhost:${PORT}/graphql`);
    });
  } catch (error) {
    console.error(error);
  }
}

startServer();