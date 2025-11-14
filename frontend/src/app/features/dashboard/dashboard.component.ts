import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatChipsModule } from '@angular/material/chips';
import { AuthService } from '../../core/services/auth.service';
import { TransactionService } from '../../core/services/transaction.service';
import { ThemeService } from '../../core/services/theme.service';
import { User } from '../../shared/models/user.model';
import { Transaction, TransactionType, TransactionsFilterInput } from '../../shared/models/transaction.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatTableModule,
    MatPaginatorModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatSlideToggleModule,
    MatChipsModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  currentUser: User | null = null;
  balance = 0;
  transactions: Transaction[] = [];
  transactionForm: FormGroup;
  loading = false;
  loadingTransactions = false;
  isDarkMode = false;

  // Pagination
  totalTransactions = 0;
  pageSize = 10;
  pageIndex = 0;
  pageSizeOptions = [5, 10, 25, 50];

  // Filters
  selectedType: TransactionType | '' = '';
  transactionTypes = [
    { value: '', label: 'All Types' },
    { value: TransactionType.DEPOSIT, label: 'Deposits' },
    { value: TransactionType.WITHDRAWAL, label: 'Withdrawals' }
  ];

  displayedColumns = ['date', 'type', 'amount', 'balanceAfter'];

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private transactionService: TransactionService,
    private themeService: ThemeService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.transactionForm = this.fb.group({
      type: [TransactionType.DEPOSIT, Validators.required],
      amount: ['', [Validators.required, Validators.min(0.01)]]
    });
  }

  ngOnInit(): void {
    this.loadUserData();
    this.loadBalance();
    this.loadTransactions();

    this.themeService.isDarkMode$.subscribe(isDark => {
      this.isDarkMode = isDark;
    });
  }

  loadUserData(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  loadBalance(): void {
    this.transactionService.getBalance().subscribe({
      next: (balance) => {
        this.balance = balance;
      },
      error: (error) => {
        console.error('Error loading balance:', error);
      }
    });
  }

  loadTransactions(): void {
    this.loadingTransactions = true;

    const filter: TransactionsFilterInput = {
      page: this.pageIndex + 1,
      limit: this.pageSize
    };

    if (this.selectedType) {
      filter.type = this.selectedType as TransactionType;
    }

    this.transactionService.getTransactions(filter).subscribe({
      next: (response) => {
        this.transactions = response.transactions;
        this.totalTransactions = response.pagination.total;
        this.loadingTransactions = false;
      },
      error: (error) => {
        this.loadingTransactions = false;
        this.snackBar.open('Error loading transactions', 'Close', { duration: 3000 });
        console.error('Error loading transactions:', error);
      }
    });
  }

  onSubmit(): void {
    if (this.transactionForm.valid) {
      this.loading = true;

      const input = {
        type: this.transactionForm.value.type,
        amount: parseFloat(this.transactionForm.value.amount)
      };

      this.transactionService.createTransaction(input).subscribe({
        next: (transaction) => {
          this.loading = false;
          this.balance = transaction.balanceAfter;
          this.transactionForm.patchValue({ amount: '' });
          this.loadTransactions();

          const action = input.type === TransactionType.DEPOSIT ? 'Deposit' : 'Withdrawal';
          this.snackBar.open(`${action} successful!`, 'Close', { duration: 3000 });
        },
        error: (error) => {
          this.loading = false;
          const message = error.message || 'Transaction failed';
          this.snackBar.open(message, 'Close', { duration: 5000 });
        }
      });
    }
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadTransactions();
  }

  onFilterChange(): void {
    this.pageIndex = 0;
    this.loadTransactions();
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }

  getTransactionTypeClass(type: TransactionType): string {
    return type === TransactionType.DEPOSIT ? 'deposit' : 'withdrawal';
  }

  formatCurrency(value: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(value);
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
