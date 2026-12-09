
searchEmployees(query: string): Observable<Employee[]> {
  return this.http.get<Employee[]>(
    `/api/employees?search=${query}`
  );
}
employees: Employee[] = [];
searchTerm = new FormControl('');

this.searchTerm.valueChanges.pipe(
  debounceTime(300),
  distinctUntilChanged(),
    switchMap(query => this.searchEmployees(query)),
    catchError(error => {
      console.error('Error searching employees:', error);
      return of([]); 
    })
    ).subscribe(results => {
    this.employees = results;
    });
