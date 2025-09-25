import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchBarComponent } from './search-bar/search-bar.component';
import { SearchResultsComponent } from './search-results/search-results.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, SearchBarComponent, SearchResultsComponent], // ✅ Add CommonModule here
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  articles = [
    { title: 'Bitcoin Whitepaper', url: 'https://bitcoin.org/bitcoin.pdf', description: 'The original Bitcoin whitepaper by Satoshi Nakamoto.' },
    { title: 'Ethereum Official Docs', url: 'https://ethereum.org/en/developers/docs/', description: 'Learn how Ethereum works and how to build with it.' },
    { title: 'Binance Academy', url: 'https://academy.binance.com/', description: 'Crypto trading and blockchain learning platform.' },
    { title: 'CoinMarketCap', url: 'https://coinmarketcap.com/', description: 'Track cryptocurrency prices, volume, and market caps.' },
    { title: 'CryptoPanic', url: 'https://cryptopanic.com/', description: 'News aggregator for cryptocurrency traders.' },
    { title: 'Investopedia Crypto', url: 'https://www.investopedia.com/cryptocurrency-4427699', description: 'Educational articles on cryptocurrency and blockchain.' },
    { title: 'TradingView', url: 'https://www.tradingview.com/', description: 'Charts and trading analysis for stocks and crypto.' },
    { title: 'Glassnode', url: 'https://glassnode.com/', description: 'On-chain crypto market intelligence and analytics.' }
  ];

  filteredResults = this.articles;  
  searchPerformed: boolean = false;   // ✅ Declare property

  updateResults(term: string) {
    this.filteredResults = this.articles.filter(article =>
      article.title.toLowerCase().includes(term.toLowerCase()) ||
      article.description.toLowerCase().includes(term.toLowerCase())
    );

    this.searchPerformed = true; // ✅ Set flag after search
  }
}
