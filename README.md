<!-- for multi tenent means multi user authenticated app use permissions instead of role -->

<Protect> - https://clerk.com/docs/components/protect

rbac-https://clerk.com/docs/guides/basic-rbac

Notes for server actions--

server action is a function, server comp is function with jsx

1-server actions are for mutating data like post req, eg.. update cart, submit form.

2-actions are not for fetching data

3- by default every .tsx/.jsx file is and server component

4- to make .ts/.js file as server action, use "use server at the top of it."

5- u can call server action in client comp. making onSubmit/onClick function as async.
