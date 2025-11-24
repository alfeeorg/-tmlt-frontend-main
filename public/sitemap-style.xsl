<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet 
    version="1.0"
    xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
    xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
    xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
>
    <xsl:output method="html" encoding="UTF-8"/>
    <xsl:template match="/">
        <html>
            <head>
                <title>XML-карта сайта</title>
                <style>
                    * {
                        box-sizing: border-box;
                    }
                    h1 {
                        margin: 0;
                        color: #ffffff;
                    }
                    body {
                        font-family: Arial, sans-serif;
                        background-color: #f6f7f9;
                        color: #081b2e;
                        margin: 0 0 40px 0;
                    }
                    .container {
                        max-width: 1200px;
                        margin: 0 auto;
                        padding: 20px;
                        background-color: #ffffff;
                        border-radius: 8px;
                        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
                    }
                    .heading-wrap {
                        display: flex;
                        width: 100%;
                        max-width: 100%;
                        background-color: #006be8;
                        padding: 40px 20px;
                        margin-bottom: 40px;
                    }
                    .heading {
                        max-width: 1200px;
                        margin: 0 auto;
                    }
                    .heading {
                        width: 100%;
                    }
                    table {
                        width: 100%;
                        border-collapse: collapse;
                        margin-top: 20px;
                    }
                    th, td {
                        border: 1px solid #dee2e6;
                        padding: 12px;
                        text-align: left;
                    }
                    th {
                        background-color: #e9ecef;
                        color: #495057;
                        font-weight: bold;
                    }
                    tr:nth-child(even) {
                        background-color: #f2f2f2;
                    }
                    tr:hover {
                        background-color: #e2e6ea;
                    }
                    p {
                        margin: 0;
                    }
                    a {
                        display: flex;
                        color: #007bff;
                        text-decoration: none;
                    }
                    a span {
                        margin: -1px 5px 0 0;
                    }
                    a:hover {
                        text-decoration: underline;
                        cursor: pointer;
                    }
                    .mt-20 {
                        margin-top: 20px;
                    }
                </style>
            </head>
            <body>
                <div class="heading-wrap">
                    <div class="heading">
                        <h1>XML-карта сайта</h1>
                    </div>
                </div>
                <div class="container">
                    <a href="/sitemap_index.xml">
                        <span>←</span> К индексному файлу XML-карты сайта
                    </a>
                    <p class="mt-20">Эта XML-карта сайта содержит <xsl:value-of select="count(//*[local-name() = 'url'])"/> URL</p>
                    <table>
                        <thead>
                            <tr>
                                <th>URL</th>
                                <th>Последнее изменение</th>
                                <th>Изображения</th>
                            </tr>
                        </thead>
                        <tbody>
                            <xsl:apply-templates select="s:urlset/s:url" xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9"/>
                        </tbody>
                    </table>
                </div>
            </body>
        </html>
    </xsl:template>
    <xsl:template match="s:url" xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9">
        <tr>
            <td>
                <a href="{s:loc}">
                    <xsl:value-of select="s:loc"/>
                </a>
            </td>
            <td><xsl:value-of select="s:lastmod"/></td>
            <td>
                <xsl:choose>
                    <xsl:when test="count(image:image) > 0">
                        <xsl:value-of select="count(image:image)"/>
                    </xsl:when>
                    <xsl:otherwise>
                        0
                    </xsl:otherwise>
                </xsl:choose>
            </td>
        </tr>
    </xsl:template>
</xsl:stylesheet>