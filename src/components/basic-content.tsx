import { memo } from 'react'
import ReactMarkdownWrapper from './react-markdown'


const BasicContent = ({
  item,
}: any) => {
  const {
    content,
  } = item

//   if (annotation?.logAnnotation)
//     return <Markdown content={annotation?.logAnnotation.content || ''} />

  // Preserve Windows UNC paths and similar backslash-heavy strings by
  // wrapping them in inline code so Markdown renders backslashes verbatim.
  let displayContent = content
  if (typeof content === 'string' && /^\\\\\S.*/.test(content) && !/^`.*`$/.test(content)) {
    displayContent = `\`${content}\``
  }

  return (
    <div className="prose prose-slate max-w-none">
      <ReactMarkdownWrapper
        latexContent={displayContent}
      />
    </div>
  )
}

export default memo(BasicContent)
