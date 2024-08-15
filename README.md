<!-- for multi tenent means multi user authenticated app use permissions instead of role -->

<Protect> - https://clerk.com/docs/components/protect

rbac-https://clerk.com/docs/guides/basic-rbac

Notes for server actions--

server action is a function, server comp is function with jsx

1-server actions are for mutating data like post req, eg.. update cart, submit form.

2-actions are not for fetching data ?--> server actions use only POST req, so best practice is dont use server actions to fetch data.

3- by default every .tsx/.jsx file is and server component

4- to make .ts/.js file as server action, use "use server at the top of it."

5- u can call server action in client comp. making onSubmit/onClick function as async.

<!-- ------------------------------------------------------------------------------------- -->

while making a server action call in client compo.

in server action- at top add a auth check + at the end revalidate path.
in client comp- at top add a client side auth check + at the end form.reset()

<!-- -------------------------------------------------------------------------- -->

In our proj, we will use tenstack query + server fetching functions more in (portfolio) folder as we are fetching data there.

WHY TENSTACK QUERY-- so after mutating data ui doesnt get refreshed as its cashed, so for revalidating the ui we use "revalidatePath(/)".

PROBLEM- but when there is an update in db by other user, supose there were 2 blogs and other user added 1 now total 3 blogs in db but you have cashed result of 2 , u cant get 3rd blog until u refresh page. and as other user create the blog his ui path will be revalidated to he'll se the 3 blogs. but u cant untill u refresh page, as nextjs cashed ur result as 2 blog. But tenstack query can help refetch that data and update ui by update cache.
