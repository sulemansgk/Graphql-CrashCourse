import { gql } from 'graphql-tag';
import  db  from './../db/_db.js'


export const typeDefs = gql`
    type Game {
        id: ID!
        title: String!
        platform: [String!]!
        reviews:[Review!]
    }

    type Review {
        id: ID!
        rating: Int!
        content: String!
        game: Game!
        author:Author!
    }

    type Author {
        id: ID!
        name: String!
        verified: Boolean!
        reviews:[Review!]
    }

    type Query {
        reviews: [Review]
            review(id:ID!):Review,
        games: [Game]
            game(id:ID!):Game,
        authors: [Author]
            author(id:ID!):Author,
    }
    
    type Mutation {
        addGame(game: AddGameInput!): Game
        deleteGame(id: ID!): [Game]
  }
  input AddGameInput {
    title: String!,
    platform: [String!]!
  }
`;

export const resolvers = {
    Query: {
        reviews: () => {
            return db.reviews
        },
        review: (_, args) => {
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
        author: (_, args) => {
            return db.authors.find((e) => e.id === args.id);
        },
    },
    Game: { 
        reviews(parent){
            return db.reviews.filter((e)=> e.game_id === parent.id)
         }
    },
    Review: {
        author(parent) {
            return db.authors.find((a) => a.id === parent.author_id)
        },
        game(parent) {
            return db.games.find((g) => g.id === parent.game_id)
        }
    },
    Author: {
        reviews(parent) {
            return db.reviews.filter((r) => r.author_id === parent.id)
        },
        
  
    },
    Mutation: {
        addGame(_, args) {
            let game = {
                ...args.game, 
                id: Math.floor(Math.random() * 10000).toString()
            }
            db.games.push(game)

            return game
        },
        deleteGame(_, args) {
        db.games = db.games.filter((g) => g.id !== args.id)

        return db.games
        }
  }
};