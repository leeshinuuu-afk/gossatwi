document.addEventListener('DOMContentLoaded', () => {
    // 20개 질문 데이터 및 각 선택지별 가중치 매핑
    const questionsData = [
        {
            q: "야간 자율학습(면학) 시간, 갑자기 정전이 되었다! 당신의 행동은?",
            options: [
                { text: '① "이때다!" 소리 지르며 앞문으로 튀어 나가 복도를 장악한다.', scores: { E: 1, F: 1 } },
                { text: '② 조용히 폰을 켜서 친구들과 단톡방에서 상황을 파악한다.', scores: { P: 1, C: 1 } },
                { text: '③ 어둠 속에서도 묵묵히 타이머를 켜고 단어장을 계속 외운다.', scores: { T: 1, R: 1 } },
                { text: '④ 감성에 젖어 창밖을 보며 "세상의 멸망인가..." 혼잣말을 한다.', scores: { M: 1, C: 1 } }
            ]
        },
        {
            q: "수행평가 조별 과제 조장이 되었다. 당신의 운영 스타일은?",
            options: [
                { text: '① 역할 분담 칼같이 하고, 기간 내 안 해오면 가차 없이 이름 뺀다고 경고한다.', scores: { T: 1, R: 1 } },
                { text: '② "얘들아 우리 싸우지 말고 재밌게 하자~" 일단 친목부터 다진다.', scores: { P: 1, E: 1 } },
                { text: '③ 그냥 내가 다 해버리고 말지, 조원들 신경 안 쓰고 혼자 하드캐리한다.', scores: { T: 1, C: 1 } },
                { text: '④ 계획은 거창한데 중간에 상황이 꼬이면 혼자 스트레스 받아서 앓아누운 다.', scores: { M: 1, C: 1 } }
            ]
        },
        {
            q: "모의고사 성적이 처참하게 나왔을 때 당신의 반응은?",
            options: [
                { text: '① 오답 노트를 펴고 틀린 원인을 냉정하게 분석한다.', scores: { T: 1, R: 1 } },
                { text: '② "인생은 모의고사가 전부가 아니야!"라며 현실 부정하고 매점으로 달려간다.', scores: { F: 1, E: 1 } },
                { text: '③ 친구들에게 이번 시험 얼마나 어려웠는지 하소연하며 위로를 구한다.', scores: { P: 1, M: 1 } },
                { text: '④ 내 성적보다 나보다 공부 못하던 애가 더 잘 나왔는지 눈치 본다.', scores: { S: 1, C: 1 } }
            ]
        },
        {
            q: "수업 시간, 선생님이 갑자기 어려운 질문을 던지며 받아칠 사람을 찾는다.",
            options: [
                { text: '① 일부러 눈을 마주치며 "저요!"하고 창의적인 드립을 칠 준비를 한다.', scores: { E: 1, F: 1 } },
                { text: '② 절대 눈을 마주치지 않기 위해 필기하는 척 고개를 푹 숙인다.', scores: { C: 1, M: 1 } },
                { text: '③ "선생님, 그 질문의 전제가 잘못된 것 같은데요?"라며 따진다.', scores: { T: 1, R: 1 } },
                { text: '④ 그냥 아무 생각이 없다. 지금 점심 메뉴가 뭔지만 고민 중이다.', scores: { F: 1, C: 1 } }
            ]
        },
        {
            q: "늦은 밤, 기숙사 소등 시간이 지났다. 배가 너무 고픈데 방에 컵라면이 있다면?",
            options: [
                { text: '① 사감이 오든 말든 스릴을 즐기며 화장실에서 물을 받아 끓여 먹는다.', scores: { F: 1, E: 1 } },
                { text: '② 걸리면 벌점이니까 꾹 참고 내일 아침 급식을 기다린다.', scores: { S: 1, C: 1 } },
                { text: '③ 룸메이트들을 꼬셔서 공범으로 만들어 같이 먹는다.', scores: { P: 1, E: 1 } },
                { text: '④ "누가 끓여주면 한 입만 먹을 텐데..." 누워서 망상만 한다.', scores: { M: 1, C: 1 } }
            ]
        },
        {
            q: "기숙사 점호 시간, 사감 선생님이 방 청소 상태를 지적하며 벌점을 주겠다고 한다.",
            options: [
                { text: '① "죄송합니다! 바로 시정하겠습니다!" 우렁차게 답하며 반성하는 척을 잘한다.', scores: { E: 1, S: 1 } },
                { text: '② "이 정도면 깨끗한 거 아닌가요?" 속으로 투덜대며 사감의 눈을 매섭게 쳐다본다.', scores: { F: 1, T: 1 } },
                { text: '③ 룸메이트 탓을 은근히 하며 내 책임이 아님을 어필한다.', scores: { T: 1, M: 1 } },
                { text: '④ 지적당하자마자 가슴이 쿵쾅거리고 밤새 감점 걱정에 잠을 못 잔다.', scores: { C: 1, M: 1 } }
            ]
        },
        {
            q: "주말 귀가날, 짐을 싸는 당신의 모습은?",
            options: [
                { text: '① 일주일 전부터 리스트를 작성해 완벽하게 캐리어를 정리했다.', scores: { T: 1, R: 1 } },
                { text: '② 출발 10분 전에 대충 교복이랑 책을 가방에 쑤셔 넣는다.', scores: { F: 1, P: 1 } },
                { text: '③ 부모님이 데리러 오실 때 보여줄 열공한 흔적(안 본 문제집)을 맨 위에 얹는다.', scores: { S: 1, T: 1 } },
                { text: '④ 집 가서 놀 생각에 벌써 텐션이 올라가 기숙사 복도에서 춤추고 있다.', scores: { E: 1, F: 1 } }
            ]
        },
        {
            q: "새로 들어온 신입생/후배가 기숙사 복도에서 인사를 안 하고 지나쳤다.",
            options: [
                { text: '① "요즘 애들 군기 빠졌네"라며 혼자 속으로 삭히며 기억해 둔다.', scores: { C: 1, T: 1 } },
                { text: '② 붙잡아서 "야, 너 내가 누군지 알아?"라며 확실하게 존재감을 각인시킨다.', scores: { E: 1, S: 1 } },
                { text: '③ "그럴 수도 있지~" 쿨하게 넘어가고 내 할 일 한다.', scores: { F: 1, C: 1 } },
                { text: '④ 친해질 기회라고 생각해서 먼저 다가가 장난을 친다.', scores: { P: 1, E: 1 } }
            ]
        },
        {
            q: "학교에 마음에 드는 이성이 생겼다. 당신의 대시 방법은?",
            options: [
                { text: '① 교내에 소문이 나든 말든 매점 앞에서 대놓고 초콜릿을 주며 직진한다.', scores: { E: 1, F: 1 } },
                { text: '② 멀리서 훔쳐보기만 하고, 그 애가 지나가면 심장이 터질 것 같아 도망친다.', scores: { C: 1, M: 1 } },
                { text: '③ 친구들을 통해 그 애의 성향, 성적, 인간관계를 완벽하게 파악해 둔다.', scores: { T: 1, R: 1 } },
                { text: '④ 웃기는 드립이나 장난을 걸며 일단 친구로 스며들려고 난리를 친다.', scores: { P: 1, E: 1 } }
            ]
        },
        {
            q: "친구가 수행평가 점수 때문에 울고 있을 때 당신의 위로 방식은?",
            options: [
                { text: '① "울지마... 너 진짜 열심히 했잖아..." 같이 눈물 글썽이며 안아준다.', scores: { P: 1, M: 1 } },
                { text: '② "근데 너 저번 실기에서 감점된 것 때문에 그래? 다음엔 이거 보완해."', scores: { T: 1, R: 1 } },
                { text: '③ "야! 떡볶이 먹으러 가자! 내가 쏜다!" 기분 전환을 시켜준다.', scores: { E: 1, F: 1 } },
                { text: '④ 겉으로는 "아이고 어떡해~" 영혼 없이 위로하지만 속으로는 내 점수 생각한다.', scores: { S: 1, T: 1 } }
            ]
        },
        {
            q: "전교생이 모이는 축제나 체육대회 날, 당신의 위치는?",
            options: [
                { text: '① 무대 위에서 춤을 추거나, 응원단장을 맡아 목이 터져라 소리를 지른다.', scores: { E: 1, F: 1 } },
                { text: '② 축제 부스에서 완장을 차고 스태프 일을 하며 총괄 지휘를 한다.', scores: { S: 1, T: 1 } },
                { text: '③ 구석 벤치나 스탠드에 앉아 친구랑 에어팟 한쪽씩 나눠 끼고 구경한다.', scores: { C: 1, M: 1 } },
                { text: '④ 축제고 뭐고 운동장 구석에서 축구공/농구공 굴리며 땀 흘리고 있다.', scores: { P: 1, E: 1 } }
            ]
        },
        {
            q: "단짝 친구가 나 말고 다른 친구랑 부쩍 친하게 지내는 모습을 보았다.",
            options: [
                { text: '① "나랑 멀어지려는 건가..." 혼자 온갖 소설을 쓰며 우울해한다.', scores: { M: 1, C: 1 } },
                { text: '② 아무렇지 않게 그 무리에 끼어들어서 내가 대화를 주도한다.', scores: { E: 1, P: 1 } },
                { text: '③ 별로 신경 안 쓴다. 인간관계는 원래 돌고 도는 거니까.', scores: { R: 1, C: 1 } },
                { text: '④ 괘씸해서 나도 다른 친구랑 보란 듯이 친한 척 사진 찍어 스토리에 올린다.', scores: { S: 1, E: 1 } }
            ]
        },
        {
            q: "학교 매점에서 마지막 남은 최애 빵을 두고 다른 반 애와 눈이 마주쳤다.",
            options: [
                { text: '① 매섭게 째려보며 기선제압을 한 뒤 빵을 낚아챈다.', scores: { T: 1, E: 1 } },
                { text: '② "아, 쓰읍..." 가위바위보 하자고 넉살 좋게 제안한다.', scores: { P: 1, E: 1 } },
                { text: '③ 양보하고 조용히 다른 거 고르거나 교실로 돌아온다.', scores: { C: 1, F: 1 } },
                { text: '④ 돈을 더 주겠다고 딜을 하거나, 말도 안 되는 논리로 양보를 받아낸다.', scores: { R: 1, T: 1 } }
            ]
        },
        {
            q: "담임 선생님이 반 전체에게 연대책임으로 단체 기합을 주거나 잔소리를 하신다.",
            options: [
                { text: '① 고개를 숙이고 진심으로 반성하며 빨리 끝나길 기도한다.', scores: { C: 1, M: 1 } },
                { text: '② "잘못은 쟤네가 했는데 왜 우리가?" 표정 관리가 안 되고 다리 떨며 반발한다.', scores: { T: 1, R: 1 } },
                { text: '③ 분위기가 엄숙해지니 왠지 모르게 딴생각이 나고 웃음이 나와 참기 힘들다.', scores: { F: 1, E: 1 } },
                { text: '④ 선생님 눈치 보면서 분위기 풀어보려고 중간에 아부 섞인 대답을 던진다.', scores: { S: 1, P: 1 } }
            ]
        },
        {
            q: "시험이 끝난 당일 오후, 당신의 계획은?",
            options: [
                { text: '① PC방, 코노, 시내 투어까지 풀코스로 달릴 파티원을 모집한다.', scores: { P: 1, E: 1 } },
                { text: '② 집이나 기숙사 침대에 대자로 누워서 넷플릭스만 정주행한다.', scores: { C: 1, F: 1 } },
                { text: '③ 가채점 결과 들고 바로 학원이나 독서실 가서 다음 시험 준비한다.', scores: { T: 1, R: 1 } },
                { text: '④ 몰래 썸녀/썸남이랑 빠져나가서 둘만의 데이트를 즐긴다.', scores: { P: 1, M: 1 } }
            ]
        },
        {
            q: "이 '해성인 테스트'를 만든 고들고들에게 한마디 한다면?",
            options: [
                { text: '① "퀄리티 대박이네. 해성고 고증 제대로 했다."', scores: { T: 1, R: 1 } },
                { text: '② "분석적인 척하는데 질문이 너무 뻔함."', scores: { T: 1, C: 1 } },
                { text: '③ "재밌다! 이거 바로 복사해서 단톡방에 다 뿌려야지."', scores: { P: 1, E: 1 } },
                { text: '④ "결과 뭐 나올지 긴장되네. 이상한 거 나오진 않겠지?"', scores: { M: 1, S: 1 } }
            ]
        },
        // --- 새로 추가된 설렘 텐션 문항 (Q17 ~ Q20) ---
        {
            q: "주말 귀가를 안 하고 학교에 남은 잔류 주말, 아무도 없는 텅 빈 면학실에 그 애와 나 둘만 남았다. 펜 굴리는 소리만 들리는 적막 속에서 갑자기 그 애가 내 옆자리로 의자를 드르륵 끌고 와 앉을 때, 가장 심장이 덜컥하는 순간은?",
            options: [
                { text: '① 모르는 문제를 물어보며 얼굴을 훅 들이밀어, 그 애의 숨결이나 향수 냄새가 훅 끼칠 때', scores: { E: 1, F: 1 } },
                { text: '② 턱을 갰던 손을 스르륵 내려 내 책상 위에 둔 손 옆에 은근슬쩍 가까이 올려놓을 때', scores: { C: 1, P: 1 } },
                { text: '③ 공부하는 나를 빤히 쳐다보는 시선이 느껴져서 고개를 돌렸다가, 정확하게 눈이 마주쳤는데도 피하지 않고 생긋 웃어줄 때', scores: { S: 1, E: 1 } },
                { text: '④ 덥다면서 교복 셔츠 소매를 걷어 올리는데, 은근히 드러난 탄탄한 팔뚝과 손목 잔근육이 눈에 들어올 때', scores: { R: 1, T: 1 } }
            ]
        },
        {
            q: "밤 점호가 끝나고 불이 꺼진 기숙사 방, 침대에 누워 폰을 보고 있는데 썸남/썸녀에게서 카톡이 왔다. 액정에 뜬 메시지를 확인하자마자 이불을 차며 입을 틀어막게 되는 내용은?",
            options: [
                { text: '① 지금 기숙사 베란다 창문 밖을 내다보라고 해서 보니, 가로등 밑에서 나를 향해 손을 흔들고 서 있을 때', scores: { E: 1, F: 1 } },
                { text: '② 아까 매점 앞에서 스쳐 지나갈 때 귀여웠다며, 내일 아침 급식 먹을 때 자기 옆자리에 앉으라고 콕 집어 말할 때', scores: { S: 1, R: 1 } },
                { text: '③ 늦은 밤인데 자꾸 내 생각이 나서 잠이 안 온다며 은근슬쩍 핑계를 대고 계속 선톡을 이어갈 때', scores: { M: 1, P: 1 } },
                { text: '④ 주말에 집에 가는지 물어보며, 이번 주말에 서울이나 진주 나갈 때 둘이서만 영화 보러 가자고 약속을 잡을 때', scores: { T: 1, R: 1 } }
            ]
        },
        {
            q: "축제 무대나 체육대회 준비로 늦은 밤까지 강당에 남아 땀 흘리며 연습하다가 맞이한 쉬는 시간, 그 애가 차가운 음료수 캔을 들고 내 옆자리에 털썩 걸터앉았다. 이때 훅 들어오는 현실 설렘 포인트는?",
            options: [
                { text: '① 차가운 캔 음료를 건네받는 순간, 그 애의 뜨거운 손가락과 내 손이 생각보다 길게 겹쳐 머무를 때', scores: { C: 1, M: 1 } },
                { text: '② 땀에 젖은 앞머리를 쓸어 넘기며 거친 숨을 고르는 그 애의 옆모습이 평소보다 훨씬 어른스러워 보일 때', scores: { R: 1, S: 1 } },
                { text: '③ 힘들어서 지쳐 있는 나를 보더니, 무심한 표정으로 툭 다가와 내 머리를 가볍게 쓰다듬어 주거나 헝클어뜨릴 때', scores: { E: 1, P: 1 } },
                { text: '④ 시끄러운 강당 소음 속에서 오직 둘만의 거리가 가까워져, 서로의 가쁜 숨소리까지 다 들릴 때', scores: { F: 1, M: 1 } }
            ]
        },
        {
            q: "비가 장대비처럼 쏟아지는 하교 시간, 우산이 없어서 건물 현관 앞에 멍하니 서 있는데 그 애가 다가와 자기 우산을 내 쪽으로 확 기울여준다. 어깨가 바짝 밀착된 채 빗속을 걸어갈 때, 나를 제대로 미치게 만드는 상황은?",
            options: [
                { text: '① 빗방울이 그 애 옷에 다 튀는데도 자기 어깨가 젖는 건 신경 안 쓰고 우산을 완전히 내 쪽으로 다 밀어줄 때', scores: { P: 1, M: 1 } },
                { text: '② 물웅덩이를 피하려다 중심을 잃은 내 허리나 손목을 그 애가 순간적으로 꽉 낚아채며 중심을 잡아줄 때', scores: { E: 1, R: 1 } },
                { text: '③ 주변 빗소리가 너무 커서 말소리가 잘 안 들리자, 내 귀 바로 옆까지 얼굴을 가까이 대고 나지막하게 말을 건넬 때', scores: { C: 1, S: 1 } },
                { text: '④ 비가 오니까 일부러 천천히 걷자면서, 내 짧은 보폭에 맞춰 보폭을 줄여서 나란히 걸어줄 때', scores: { T: 1, F: 1 } }
            ]
        }
    ];

    // 질문 배열 랜덤 셔플
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    // 질문 렌더링 함수 (매 시작마다 셔플되도록)
    function renderQuestions() {
        shuffleArray(questionsData);
        const qContainer = document.getElementById('questions-container');
        qContainer.innerHTML = '';
        
        questionsData.forEach((item, index) => {
            const qNum = index + 1;
            const card = document.createElement('div');
            card.className = 'question-card';
            card.id = `q${qNum}`;
            
            let optionsHtml = '';
            item.options.forEach((opt, optIndex) => {
                optionsHtml += `<button class="option-btn" data-val="${optIndex}">${opt.text}</button>`;
            });

            card.innerHTML = `
                <h2 style="line-height: 1.5; font-size: 1.25rem;">Q${qNum}. ${item.q}</h2>
                <div class="options" data-name="q${qNum}">
                    ${optionsHtml}
                </div>
            `;
            qContainer.appendChild(card);
        });

        if(document.getElementById('q1')) document.getElementById('q1').classList.add('active');

        // 옵션 클릭 이벤트 (새로 렌더링될 때마다 이벤트 리스너 다시 연결)
        document.querySelectorAll('.options').forEach(optionsContainer => {
            const qName = optionsContainer.dataset.name;
            optionsContainer.querySelectorAll('.option-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    optionsContainer.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
                    e.target.classList.add('selected');
                    state.answers[qName] = parseInt(e.target.dataset.val);
                });
            });
        });
    }

    // 자연스럽게 다듬은 16개 모든 유형 매핑 (평범 제거, PCSM 추가)
    const typesDict = {
        "PCFM": { name: "레전드멘헤라불안형", desc: "시험 기간이나 수행평가 시즌만 다가오면 멘탈이 바사삭 부서지는 타입이에요. 툭 치면 눈물을 쏟을 것 같이 예민해지지만, 한편으로는 누군가 내 마음을 알아주고 다독여주길 바라는 여린 마음의 소유자랍니다." },
        "PEFM": { name: "양세형", desc: "단 1초도 입을 쉬지 않는 해성고 최고의 까불이! 킹받는 드립과 온갖 몸개그로 교실 분위기를 하드캐리하지만, 가끔 선을 넘어서 선생님이나 친구들에게 눈총을 받기도 해요." },
        "TESR": { name: "가오형", desc: "빳빳하게 깃을 세운 교복, 각 잡힌 걸음걸이는 필수! 남들의 시선과 자신만의 '멋'이 세상에서 가장 중요한 폼생폼사 유형입니다. 겉모습에 신경 쓰는 만큼 자기 관리도 확실하죠." },
        "PESR": { name: "우리 형", desc: "뛰어난 리더십과 특유의 친근함을 동시에 갖춘 완벽한 호감형 인간! 칭찬을 아끼지 않고 의리가 넘쳐서 선후배 모두가 입을 모아 '우리 형'이라 부르는 따뜻한 사람입니다." },
        "TEFR": { name: "역삼각형", desc: "넘치는 체력을 주체할 수 없는 운동 중독자! 점심시간 5분 전부터 이미 몸이 들썩이며, 급식을 삼키자마자 무조건 운동장이나 체육관으로 돌진하는 피지컬 괴물입니다." },
        "TEFM": { name: "선생님등골브레이크형", desc: "악의는 전혀 없지만, 매번 기발한 사고를 쳐서 담임 선생님이 뒷목을 잡게 만드는 요주의 인물입니다. 누구도 생각지 못한 창의적인 방식으로 교칙의 허점을 찾아내는 재능이 있어요." },
        "TCSR": { name: "층장", desc: "기숙사의 평화를 지키는 절대 수호자. 칼 같은 성격으로 점호 시간을 완벽하게 지배하며, 규율을 어기는 자에게 자비란 없습니다. 마음속 깊은 곳에 은근한 권력욕을 숨기고 있어요." },
        "PCSR": { name: "반장", desc: "묵묵하게 반의 궂은일과 잡무를 도맡아 하는 FM의 정석! 선생님들의 두터운 신임을 한 몸에 받지만, 그만큼 책임감 때문에 뒤에서 은근히 혼자 스트레스를 많이 받는 짠한 유형입니다." },
        "TCFR": { name: "니가뭔데나를이런유형으로나눠라고하는형", desc: "테스트를 진행하는 와중에도 '아니 이 질문 개연성이 좀 떨어지는데?'라며 속으로 논리적 분석과 반발을 멈추지 않는, 남의 시선 따위 신경 쓰지 않는 극강의 마이웨이 냉철주의자입니다." },
        "PESM": { name: "학생회", desc: "학교에서 열리는 모든 행사에는 내 지분이 있어야 직성이 풀립니다. 감투 쓰는 것을 은근히 즐기며, 늘 인싸 대열의 중심에 합류하고 싶어 안달 난 귀여운 야망가입니다." },
        "TCSM": { name: "나누아임형", desc: "속으로는 '나 누군지 알아?'를 시전하며 스포트라이트를 받고 싶어 하는 관종이지만, 겉으로는 한없이 도도하고 쿨한 척 자신을 숨깁니다. 자기애가 우주를 뚫고 나가는 타입!" },
        "TCFM": { name: "성형", desc: "학업이나 자신이 꽂힌 특정 분야에 영혼을 갈아 넣은 완성형 괴물. 하지만 무언가에 너무 몰두한 나머지 멘탈이 가끔 안드로메다로 날아가 있어 범접하기 힘든 묘한 아우라를 풍깁니다." },
        "PEFR": { name: "사랑꾼(학교에서 일탈 연애)", desc: "학교생활의 묘미는 바로 연애! 복도, 매점, 면학실 어디서든 틈만 나면 눈빛 교환을 멈추지 않아요. 선생님이나 친구들에게 들키기 직전의 그 찌릿한 스릴을 오히려 즐기는 강심장입니다." },
        "PCFR": { name: "기숙사에서라면끓여먹을것만같은형", desc: "밤마다 기숙사에서 아슬아슬한 스릴을 즐기는 야식의 지배자. 언제 들킬지 모르는 쫄깃함 속에서 몰래 끓여 먹는 라면 스프 냄새야말로 이들의 진정한 정체성입니다." },
        "TESM": { name: "싸패", desc: "시험을 망치거나 수행평가를 조져서 우울해하는 친구 앞에서 '어? 난 다 맞았는데?'를 너무나 해맑고 아무렇지 않게 시전하는, 공감 능력 제로의 소시오패스 꿈나무입니다." },
        "PCSM": { name: "프로관전러형", desc: "남 일에 직접 나서진 않지만 온갖 가십과 소문은 다 꿰뚫고 있는 기숙사 내 최고 정보통. 겉으로는 조용하지만 속으로는 모든 상황을 관망하는 은근한 흑막 스타일입니다." }
    };

    const TOTAL_QUESTIONS = questionsData.length;
    
    // 앱 상태
    const state = {
        currentStep: 1,
        answers: {}, // { q1: 0, q2: 2 ... }
        resultType: ''
    };

    // DOM 요소
    const screens = {
        home: document.getElementById('home-screen'),
        survey: document.getElementById('survey-screen'),
        result: document.getElementById('result-screen'),
        complete: document.getElementById('complete-screen'),
        admin: document.getElementById('admin-screen')
    };

    renderQuestions(); // 초기 렌더링

    // 화면 전환
    function showScreen(screenName) {
        Object.values(screens).forEach(screen => {
            if (screen) screen.classList.remove('active');
        });
        if (screens[screenName]) {
            screens[screenName].classList.add('active');
        }
    }

    function handleRouting() {
        const hash = window.location.hash;
        if (hash === '#admin') {
            showScreen('admin');
            loadAdminData();
        } else {
            showScreen('home');
        }
    }
    window.addEventListener('hashchange', handleRouting);
    handleRouting();

    // 홈 화면 버튼
    document.getElementById('start-btn')?.addEventListener('click', () => {
        state.currentStep = 1;
        state.answers = {};
        
        // 새로 시작할 때마다 배열을 무작위로 섞고 새로 렌더링
        renderQuestions();

        document.getElementById('final-worry-input').value = '';
        showScreen('survey');
        updateSurveyUI();
    });

    document.getElementById('home-btn')?.addEventListener('click', () => {
        window.location.hash = '';
        showScreen('home');
    });
    document.getElementById('admin-home-btn')?.addEventListener('click', () => {
        window.location.hash = '';
    });

    // 이전/다음
    document.getElementById('prev-btn')?.addEventListener('click', () => {
        if (state.currentStep > 1) {
            state.currentStep--;
            updateSurveyUI();
        }
    });

    document.getElementById('next-btn')?.addEventListener('click', () => {
        if (state.answers[`q${state.currentStep}`] !== undefined) {
            if (state.currentStep < TOTAL_QUESTIONS) {
                state.currentStep++;
                updateSurveyUI();
            }
        } else {
            alert('답변을 선택해주세요.');
        }
    });

    // 결과 보기
    document.getElementById('show-result-btn')?.addEventListener('click', () => {
        if (state.answers[`q${TOTAL_QUESTIONS}`] !== undefined) {
            calculateResult();
            showScreen('result');
        } else {
            alert('답변을 선택해주세요.');
        }
    });

    // UI 업데이트
    function updateSurveyUI() {
        document.getElementById('current-step').textContent = state.currentStep;
        document.getElementById('progress-fill').style.width = `${(state.currentStep / TOTAL_QUESTIONS) * 100}%`;

        document.querySelectorAll('.question-card').forEach(card => card.classList.remove('active'));
        document.getElementById(`q${state.currentStep}`).classList.add('active');

        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const showResultBtn = document.getElementById('show-result-btn');

        prevBtn.style.display = state.currentStep === 1 ? 'none' : 'block';

        if (state.currentStep === TOTAL_QUESTIONS) {
            nextBtn.style.display = 'none';
            showResultBtn.style.display = 'block';
        } else {
            nextBtn.style.display = 'block';
            showResultBtn.style.display = 'none';
        }
    }

    // 4축 MBTI 점수 계산 로직
    function calculateResult() {
        const scores = { T: 0, P: 0, E: 0, C: 0, S: 0, F: 0, R: 0, M: 0 };
        
        for (let i = 1; i <= TOTAL_QUESTIONS; i++) {
            const answerIdx = state.answers[`q${i}`];
            const qData = questionsData[i - 1]; // 셔플된 배열 기준
            const optionScores = qData.options[answerIdx].scores;
            
            for (const [axis, points] of Object.entries(optionScores)) {
                scores[axis] += points;
            }
        }

        const type1 = scores.T >= scores.P ? 'T' : 'P';
        const type2 = scores.E >= scores.C ? 'E' : 'C';
        const type3 = scores.S >= scores.F ? 'S' : 'F';
        const type4 = scores.R >= scores.M ? 'R' : 'M';
        
        const finalTypeCode = `${type1}${type2}${type3}${type4}`;
        
        let typeName = '평범 (오류)';
        let typeDesc = '특정 유형을 찾지 못했습니다.';

        if (typesDict[finalTypeCode]) {
            typeName = typesDict[finalTypeCode].name;
            typeDesc = typesDict[finalTypeCode].desc;
        }

        state.resultType = typeName;
        document.getElementById('result-type-name').textContent = typeName;
        document.getElementById('result-type-desc').textContent = typeDesc;
    }

    // 코드 생성 함수 (4자리 영숫자)
    function generateCode() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let code = '';
        for (let i = 0; i < 4; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return code;
    }

    // 제출 (Firebase Firestore)
    document.getElementById('submit-btn')?.addEventListener('click', async () => {
        const worryText = document.getElementById('final-worry-input').value.trim();
        const submitBtn = document.getElementById('submit-btn');
        submitBtn.disabled = true;
        submitBtn.textContent = '제출 중...';

        try {
            const code = generateCode();
            await db.collection('submissions').add({
                timestamp: new Date().toISOString(),
                answers: state.answers,
                type: state.resultType,
                worry: worryText || null,
                code: code,
                admin_reply: null
            });
            document.getElementById('issued-code').textContent = code;
            showScreen('complete');
        } catch (error) {
            console.error(error);
            alert('제출 중 오류가 발생했습니다: ' + error.message);
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = '최종 제출하기';
        }
    });

    // 쪽지 확인
    const replyModal = document.getElementById('reply-modal');
    document.getElementById('open-check-reply-btn')?.addEventListener('click', () => {
        replyModal.style.display = 'flex';
        document.getElementById('reply-result-area').style.display = 'none';
        document.getElementById('reply-code-input').value = '';
    });
    document.getElementById('close-reply-modal')?.addEventListener('click', () => {
        replyModal.style.display = 'none';
    });

    document.getElementById('check-reply-btn')?.addEventListener('click', async () => {
        const codeInput = document.getElementById('reply-code-input').value.trim().toUpperCase();
        if (!codeInput) return alert('코드를 입력해주세요.');

        try {
            const snapshot = await db.collection('submissions').where('code', '==', codeInput).get();

            if (snapshot.empty) {
                alert('해당 코드를 찾을 수 없습니다. 다시 확인해주세요.');
                return;
            }

            const data = snapshot.docs[0].data();
            const resultArea = document.getElementById('reply-result-area');
            const worryEl = document.getElementById('reply-my-worry');
            const replyEl = document.getElementById('reply-admin-text');

            worryEl.textContent = data.worry || '(남긴 고민이 없습니다)';

            if (data.admin_reply) {
                replyEl.textContent = data.admin_reply;
                replyEl.style.color = 'var(--text-main)';
            } else {
                replyEl.textContent = '아직 제작자의 답변이 도착하지 않았습니다. (24시간 이내 도착 예정)';
                replyEl.style.color = 'var(--text-muted)';
            }
            resultArea.style.display = 'block';
        } catch (err) {
            alert('오류: ' + err.message);
        }
    });

    // 관리자 대시보드 (Firebase)
    async function loadAdminData() {
        const adminContent = document.getElementById('admin-content');
        adminContent.innerHTML = '<p class="loading-msg">데이터를 불러오는 중입니다...</p>';

        try {
            const snapshot = await db.collection('submissions').orderBy('timestamp', 'desc').get();
            const data = snapshot.docs.map(doc => ({ _docId: doc.id, ...doc.data() }));

            if (data.length === 0) {
                adminContent.innerHTML = '<p class="loading-msg">아직 제출된 고민이 없습니다.</p>';
                return;
            }
            renderAdminDashboard(data);
        } catch (error) {
            adminContent.innerHTML = `<p class="loading-msg" style="color:red;">데이터 로드 실패: ${error.message}</p>`;
        }
    }

    function renderAdminDashboard(data) {
        let html = `<div class="stat-card"><div class="stat-title">총 참여자 수: ${data.length}명</div></div>`;
        
        // 고민/쪽지 목록
        html += `<div class="stat-card"><div class="stat-title">고민 답변 관리 (쪽지 보내기)</div>`;
        const worries = data.filter(d => d.worry); // 고민을 남긴 사람만
        
        if (worries.length === 0) {
            html += `<p style="color:var(--text-muted); font-size:0.9rem;">고민을 남긴 사용자가 없습니다.</p>`;
        } else {
            worries.forEach(item => {
                const isReplied = !!item.admin_reply;
                html += `
                    <div class="worry-item">
                        <div style="display:flex; justify-content:space-between;">
                            <span style="font-weight:700; color:var(--primary-color);">Code: ${item.code}</span>
                            <span class="reply-status ${isReplied ? 'done' : ''}">${isReplied ? '답변완료' : '대기중'}</span>
                        </div>
                        <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom: 8px;">결과 유형: ${item.type}</p>
                        <div class="worry-text">${item.worry}</div>
                        
                        ${isReplied ? `
                            <p style="font-size:0.85rem; font-weight:600;">보낸 답변:</p>
                            <div class="reply-text" style="margin-bottom:8px;">${item.admin_reply}</div>
                        ` : ''}
                        
                        <textarea id="reply-input-${item.code}" class="reply-textarea" placeholder="이곳에 답변을 작성해주세요..."></textarea>
                        <button class="primary-btn send-reply-btn" data-code="${item.code}" data-docid="${item._docId}" style="padding: 10px; font-size:0.9rem;">쪽지 보내기 / 수정하기</button>
                    </div>
                `;
            });
        }
        html += `</div>`;

        document.getElementById('admin-content').innerHTML = html;

        // 쪽지 보내기 이벤트 할당
        document.querySelectorAll('.send-reply-btn').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const code = e.target.dataset.code;
                const replyText = document.getElementById(`reply-input-${code}`).value.trim();
                
                if(!replyText) return alert('답변을 입력해주세요.');

                e.target.textContent = '전송 중...';
                try {
                    // _docId로 Firestore 문서 직접 업데이트
                    const docId = e.target.dataset.docid;
                    if (docId) {
                        await db.collection('submissions').doc(docId).update({ admin_reply: replyText });
                    } else {
                        // docId 없으면 code로 찾아서 업데이트
                        const snapshot = await db.collection('submissions').where('code', '==', code).get();
                        if (!snapshot.empty) {
                            await snapshot.docs[0].ref.update({ admin_reply: replyText });
                        }
                    }
                    alert('답변이 전송되었습니다!');
                    loadAdminData();
                } catch(err) {
                    alert('오류: ' + err.message);
                }
            });
        });
    }
});
