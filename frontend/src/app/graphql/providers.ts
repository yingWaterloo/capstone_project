import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { provideApollo } from 'apollo-angular';
import { HttpLink } from 'apollo-angular/http';
import { ApolloLink, InMemoryCache } from '@apollo/client/core';

export const graphqlProvider = provideApollo(() => {
  const httpLink = inject(HttpLink);
  const platformId = inject(PLATFORM_ID);

  const authLink = new ApolloLink((operation, forward) => {
    let token = '';

    if (isPlatformBrowser(platformId)) {
      token = localStorage.getItem('token') || '';
    }

    operation.setContext((prevContext: any) => ({
      ...prevContext,
      headers: {
        ...(prevContext?.headers || {}),
        authorization: token ? `Bearer ${token}` : ''
      }
    }));

    return forward(operation);
  });

  return {
    link: authLink.concat(
      httpLink.create({
        uri: 'http://localhost:5002/graphql'
      })
    ),
    cache: new InMemoryCache()
  };
});