import { gql } from 'graphql-tag';
import  db  from './../db/_db.js'


export const typeDefs = gql`
    type Game {
        id: ID!
        title: String!
        platform: [String!]!
    }

    type Review {
        id: ID!
        rating: Int!
        content: String!
    }

    type Author {
        id: ID!
        name: String!
        verified: Boolean!
    }

    type Query {
        reviews: [Review]
            review(id:ID!):Review,
        games: [Game]
            game(id:ID!):Game,
        authors: [Author]
            author(id:ID!):Author,
    }
`;

export const resolvers = {
  Query: {
        reviews: () => {
          return db.reviews
        },
        review: (_,args) => { 
            return db.reviews.find((e) => e.id === args.id);
        },
      
        games: () => { 
            return db.games
        },
        game: (_, args) => { 
          return db.games.find((game) => game.id === args.id)
        },
        authors: () => { 
            return db.authors
        },
         author: (_,args) => { 
            return db.authors.find((e) => e.id === args.id );
        },
  },
};