import Link from "next/link";

interface BreadcrumbProps {
  breadcrumbTitle: string;
  breadcrumbTitleTwo?: string; // made optional for flexibility
  breadcrumbTitleThree?: string; // made optional for flexibility
}

export default function Breadcrumb({
  breadcrumbTitle,
  breadcrumbTitleTwo,
  breadcrumbTitleThree,
}: BreadcrumbProps) {
  return (

        <section className="page-title centred">
            <div className="bg-image" style={{ backgroundImage: "url(/assets/images/background/page-title.jpg)" }}></div>
            <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-1.png)" }}></div>
            <div className="auto-container">
                <div className="content-box">
                    <h1>{breadcrumbTitle}</h1>
                    <ul className="bread-crumb">
                        <li><Link href="/">Home</Link></li>
                        <li>/</li>
                        {breadcrumbTitleTwo && (
                          <>
                            <li>{breadcrumbTitleTwo}</li>
                          </>
                        )}
                        <li>/</li>
                        {breadcrumbTitleThree && (
                          <>
                            <li><span>{breadcrumbTitleThree}</span></li>
                          </>
                        )}
                    </ul>
                </div>
            </div>
        </section>
  );
}
