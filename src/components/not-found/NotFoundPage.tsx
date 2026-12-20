import Page from '../site/Page'
import './not-found.css'

// The line stops here: whatever was meant to be at this address is still an outline.
export default function NotFoundPage() {
  return (
    <Page>
      <section data-bp="<NotFoundPage /> · server component" className="not-found">
        <div className="pad">
          <h1>
            This page is still an&nbsp;<span className="idea">idea</span>
          </h1>
          <p>There’s nothing built at this address. What’s already running is on the home page.</p>
          <div className="actions">
            <a className="btn btn-main" href="/">
              Back to the home page
            </a>
          </div>
        </div>
        <div className="unbuilt" aria-hidden="true">
          <svg viewBox="0 0 1440 200" preserveAspectRatio="xMinYMax slice">
            <g className="built">
              <path d="M72 200V96h62v104zM146 200V52h74v148zM232 200v-76h54v76z" />
              <path className="windows" d="M88 112v74M103 112v74M118 112v74M163 70v116M183 70v116M203 70v116M246 140v46M259 140v46M272 140v46" />
            </g>
            <path
              className="planned"
              d="M470 200V70h84v130M566 200v-86h62v86M640 200V34h92v166M744 200v-62h70v62M826 200V84h58v116M896 200V56h86v144M994 200v-70h64v70M1070 200V92h78v108M1160 200V44h60v156M1232 200v-80h92v80M1336 200V74h66v126"
            />
          </svg>
          <b>404</b>
        </div>
      </section>
    </Page>
  )
}
