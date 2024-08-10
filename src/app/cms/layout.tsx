import SignInOrOutToggle from "@/components/auth/sign-in-or-out-toggle";
import { Protect } from "@clerk/nextjs";

export default function CMSLayout({
    children, // will be a page or nested layout
}: {
    children: React.ReactNode
}) {
    return (
        <Protect
            role="portfolio-admin:org:admin"
            fallback={<p>You are not authorised to see this page.</p>}
        >

            <section>
                  <SignInOrOutToggle/>
                {/* Include shared UI here e.g. a header or sidebar */}
                {/* <nav></nav> */}

                {children}
            </section>
    </Protect>
    )
}
