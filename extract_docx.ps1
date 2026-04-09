$docxPath = 'C:\Users\Administrator\.openclaw\media\inbound\è_é_æ_æ_å_ä½_æ_æ_æ_å_å_å_20260409-1---d4f02965-e679-4aa1-b954-acb4dc8b99d2.docx'

$word = New-Object -ComObject Word.Application
$word.Visible = $false
$doc = $word.Documents.Open($docxPath)
$text = $doc.Content.Text
$doc.Close()
$word.Quit()

Write-Output $text
