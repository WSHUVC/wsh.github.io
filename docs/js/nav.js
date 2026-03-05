// ===== Navigation Data =====
// 네비게이션 항목 수정은 이 데이터만 변경하면 됩니다.
// 모든 href는 docs/ 루트 기준 상대 경로입니다.
const NAV = {
  sections: [
    {
      title: '개념 이해',
      items: [
        { title: '개요 &amp; 핵심 개념', href: 'index.html' }
      ]
    },
    {
      title: '실무 가이드',
      items: [
        {
          title: '코드 작성 규칙',
          href: 'coding-rules.html',
          children: [
            { title: '코드 컨벤션', href: 'coding-rules/code-convention.html' },
            { title: 'Unity 특수 규칙', href: 'coding-rules/unity-rules.html' },
            { title: '요약 테이블', href: 'coding-rules/summary.html' },
          ]
        },
        {
          title: '아키텍처 &amp; 구조',
          href: 'architecture.html',
          children: [
            { title: '설계 기준', href: 'architecture/design-principles.html' },
            { title: '레이어 개념', href: 'architecture/layers.html' },
            { title: 'Scene 구조', href: 'architecture/scene-structure.html' },
            { title: '폴더 구조', href: 'architecture/folder-map.html' },
            { title: '주요 클래스', href: 'architecture/key-classes.html' },
          ]
        },
        { title: '실행 흐름 &amp; 생명주기', href: 'lifecycle.html' },
        { title: '비동기 제어', href: 'async.html' },
        { title: 'Scene 간 통신', href: 'communication.html' },
        { title: '코드 예시', href: 'code-examples.html' },
      ]
    }
  ]
};

// ===== Navigation Renderer =====
(function () {
  // 현재 페이지의 사이트 루트 기준 경로 계산
  function getCurrentPagePath() {
    const path = window.location.pathname.replace(/\\/g, '/');

    // /docs/ 경로가 있으면 그 이후를 사용 (로컬 파일 서버 등)
    const docsIdx = path.lastIndexOf('/docs/');
    if (docsIdx !== -1) {
      return path.substring(docsIdx + 6);
    }

    // NAV에 정의된 모든 href를 수집하여 URL 끝부분과 매칭
    const allHrefs = [];
    for (const section of NAV.sections) {
      for (const item of section.items) {
        allHrefs.push(item.href);
        if (item.children) {
          for (const child of item.children) {
            allHrefs.push(child.href);
          }
        }
      }
    }

    for (const href of allHrefs) {
      if (path.endsWith('/' + href)) {
        return href;
      }
    }

    // 최종 fallback: 파일명만 추출
    const parts = path.split('/').filter(Boolean);
    return parts[parts.length - 1] || 'index.html';
  }

  // 현재 페이지 깊이에 따른 상대 경로 prefix 계산
  function getBasePrefix(currentPath) {
    const depth = (currentPath.match(/\//g) || []).length;
    if (depth === 0) return '';
    return '../'.repeat(depth);
  }

  // href를 현재 페이지 기준 상대 경로로 변환
  function resolveHref(href, basePrefix) {
    return basePrefix + href;
  }

  // 사이드바 HTML 생성
  function renderSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (!sidebar) return;

    const currentPath = getCurrentPagePath();
    const basePrefix = getBasePrefix(currentPath);

    let html = '';
    html += '<div class="sidebar-header">';
    html += '<h1>Octopus Studio</h1>';
    html += '<div class="subtitle">프로젝트 가이드</div>';
    html += '</div>';
    html += '<nav class="sidebar-nav">';

    for (const section of NAV.sections) {
      html += '<div class="nav-section">';
      html += '<div class="nav-section-title">' + section.title + '</div>';

      for (const item of section.items) {
        const isActive = item.href === currentPath;
        html += '<a href="' + resolveHref(item.href, basePrefix) + '"';
        if (isActive) html += ' class="active"';
        html += '>' + item.title + '</a>';

        if (item.children) {
          html += '<div class="nav-sub">';
          for (const child of item.children) {
            const isChildActive = child.href === currentPath;
            html += '<a href="' + resolveHref(child.href, basePrefix) + '"';
            if (isChildActive) html += ' class="active"';
            html += '>' + child.title + '</a>';
          }
          html += '</div>';
        }
      }

      html += '</div>';
    }

    html += '</nav>';
    sidebar.innerHTML = html;
  }

  // Breadcrumb 생성
  function renderBreadcrumb() {
    const breadcrumbEl = document.getElementById('breadcrumb');
    if (!breadcrumbEl) return;

    const currentPath = getCurrentPagePath();
    const basePrefix = getBasePrefix(currentPath);

    // 현재 페이지의 네비 트리 내 위치 탐색
    let currentItem = null;
    let parentItem = null;

    for (const section of NAV.sections) {
      for (const item of section.items) {
        if (item.href === currentPath) {
          currentItem = item;
          break;
        }
        if (item.children) {
          for (const child of item.children) {
            if (child.href === currentPath) {
              currentItem = child;
              parentItem = item;
              break;
            }
          }
        }
        if (currentItem) break;
      }
      if (currentItem) break;
    }

    if (!currentItem) return;

    // index.html은 breadcrumb 불필요
    if (currentItem.href === 'index.html') return;

    let html = '<a href="' + resolveHref('index.html', basePrefix) + '">개요</a>';

    if (parentItem) {
      html += ' &rarr; <a href="' + resolveHref(parentItem.href, basePrefix) + '">' + parentItem.title + '</a>';
    }

    html += ' &rarr; ' + currentItem.title;

    breadcrumbEl.innerHTML = html;
  }

  // DOM 준비 후 실행
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      renderSidebar();
      renderBreadcrumb();
    });
  } else {
    renderSidebar();
    renderBreadcrumb();
  }
})();
