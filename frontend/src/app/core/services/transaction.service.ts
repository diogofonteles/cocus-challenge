import { Injectable } from '@angular/core';
import { Apollo, gql } from 'apollo-angular';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  Transaction,
  CreateTransactionInput,
  TransactionsResponse,
  TransactionsFilterInput
} from '../../shared/models/transaction.model';

const CREATE_TRANSACTION_MUTATION = gql`
  mutation CreateTransaction($input: CreateTransactionInput!) {
    createTransaction(input: $input) {
      _id
      userId
      type
      amount
      balanceAfter
      createdAt
      updatedAt
    }
  }
`;

const GET_TRANSACTIONS_QUERY = gql`
  query GetTransactions($filter: TransactionsFilterInput) {
    getTransactions(filter: $filter) {
      transactions {
        _id
        userId
        type
        amount
        balanceAfter
        createdAt
        updatedAt
      }
      pagination {
        total
        page
        limit
        totalPages
        hasNextPage
        hasPreviousPage
      }
    }
  }
`;

const GET_BALANCE_QUERY = gql`
  query GetBalance {
    getBalance
  }
`;

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  constructor(private apollo: Apollo) {}

  createTransaction(input: CreateTransactionInput): Observable<Transaction> {
    return this.apollo.mutate<{ createTransaction: Transaction }>({
      mutation: CREATE_TRANSACTION_MUTATION,
      variables: { input },
      refetchQueries: [
        { query: GET_BALANCE_QUERY },
        { query: GET_TRANSACTIONS_QUERY, variables: { filter: {} } }
      ]
    }).pipe(
      map(result => result.data!.createTransaction)
    );
  }

  getTransactions(filter: TransactionsFilterInput = {}): Observable<TransactionsResponse> {
    return this.apollo.query<{ getTransactions: TransactionsResponse }>({
      query: GET_TRANSACTIONS_QUERY,
      variables: { filter },
      fetchPolicy: 'network-only'
    }).pipe(
      map(result => result.data.getTransactions)
    );
  }

  getBalance(): Observable<number> {
    return this.apollo.query<{ getBalance: number }>({
      query: GET_BALANCE_QUERY,
      fetchPolicy: 'network-only'
    }).pipe(
      map(result => result.data.getBalance)
    );
  }
}
