import { inject } from '@angular/core';
import { provideApollo } from 'apollo-angular';
import { HttpLink } from 'apollo-angular/http';
import { ApolloLink, InMemoryCache } from '@apollo/client/core';
import { HttpHeaders } from '@angular/common/http';

export const graphqlProvider = provideApollo(() => {
  const httpLink = inject(HttpLink);

  const authLink = new ApolloLink((operation, forward) => {
    const token = localStorage.getItem('token');
    
    let headers = new HttpHeaders();
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    operation.setContext({
      headers: headers
    });

    return forward(operation);
  });

  return {
    link: authLink.concat(
      httpLink.create({ uri: 'http://localhost:5002/graphql' })
    ),
    cache: new InMemoryCache()
  };
});