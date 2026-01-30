const books = [
  {
    title: "React Billionaire",
    pages: 250,
    author: {
      name: 'Alice',
      age: 35
    },
    available: false,
    price: '101€',
    tags: ['advanced', 'js', 'react', 'senior']
  },
  {
    title: "Advanced JS",
    pages: 500,
    author: {
      name: 'Bob',
      age: 20
    },
    available: true,
    price: '25€',
    tags: ['advanced', 'js', 'mid-senior']
  },
  {
    title: "CSS Secrets",
    pages: 320,
    author: {
      name: 'Alice',
      age: 17
    },
    available: true,
    price: '8€',
    tags: ['html', 'css', 'junior']
  },
  {
    title: "HTML Mastery",
    pages: 200,
    author: {
      name: 'Charlie',
      age: 50
    },
    available: false,
    price: '48€',
    tags: ['html', 'advanced', 'junior', 'mid-senior']
  },
];

//console.log(books)


//SNACK 1
const longBooks = books.filter(books => books.pages > 300);
console.log(longBooks)

const longBooksTitles = longBooks.map(longBooks => longBooks.title);
console.log(longBooksTitles);

books.forEach(books => console.log(books.title));
longBooksTitles.forEach(title => console.log(title));




//SNACK 2
const availableBooks = books.filter(books => books.available === true);
console.log(availableBooks);

const discountedBooks = availableBooks.map(book => {
  const price = parseFloat(book.price.replace('€', ' '));
  const discountedPrice = (price * .8).toFixed(2);
  return {
    ...book,
    price: `${discountedPrice}€`
  }
});
console.log(discountedBooks);

const fullPricedBook = discountedBooks.find(book => {
  const price = parseFloat(book.price.replace('€', ' '));
  return price % 1 === 0;
  // oppure: return Number.isInteger(price);
});
console.log(fullPricedBook);




//SNACK 3
const authors = books.map(books => books.author);
console.log(authors)

const areAuthorsAdults = authors.every(author => author.age >= 18);
authors.sort((a, b) => a.age - b.age * (areAuthorsAdults ? 1 : -1));
console.log(authors);





//SNACK 4
const ages = authors.map(authors => authors.age);
console.log(ages);
const agesSum = ages.reduce((acc, curr) => acc + curr, 0);
console.log(`Età media: ${agesSum / ages.lenght}`);