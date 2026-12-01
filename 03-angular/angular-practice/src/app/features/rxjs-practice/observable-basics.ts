import { Observable } from "rxjs";

const numbers$ = new Observable<number>((observer) => {
  console.log('Observable started');
  
  observer.next(5);
  observer.next(10);
  observer.next(15);
  observer.next(20);
  observer.next(25);
  observer.complete();
});

numbers$.subscribe({
  next: (value) => console.log('Value:', value),
  error: (error) => console.error(error),
  complete: () => console.log('Stream Finished')
});



