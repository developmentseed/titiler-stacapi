window.BENCHMARK_DATA = {
  "lastUpdate": 1796929665794,
  "repoUrl": "https://github.com/developmentseed/titiler-stacapi",
  "entries": {
    "TiTiler-STACapi Benchmarks": [
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d3c4140b5f71c2abcacda9acdd686103c8ae90f4",
          "message": "Merge pull request #91 from developmentseed/ci/add-benchmark\n\nci: add benchmark",
          "timestamp": "2026-08-06T16:30:09+02:00",
          "tree_id": "79d79fd45b28c784d055115500185ddb0d1b24bb",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/d3c4140b5f71c2abcacda9acdd686103c8ae90f4"
        },
        "date": 1786026721399,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 4.907532927104517,
            "unit": "iter/sec",
            "range": "stddev: 0.02010424691861108",
            "extra": "mean: 203.76837299999693 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 11.032621040595368,
            "unit": "iter/sec",
            "range": "stddev: 0.011764435722685472",
            "extra": "mean: 90.64029266666769 msec\nrounds: 12"
          },
          {
            "name": "Mosaic-Z2",
            "value": 14.777808473132621,
            "unit": "iter/sec",
            "range": "stddev: 0.009986359866765037",
            "extra": "mean: 67.66903237500266 msec\nrounds: 16"
          },
          {
            "name": "Mosaic-Z3",
            "value": 24.607092958864765,
            "unit": "iter/sec",
            "range": "stddev: 0.0015195949191137822",
            "extra": "mean: 40.6386890833339 msec\nrounds: 24"
          },
          {
            "name": "Mosaic-Z4",
            "value": 33.80801282502966,
            "unit": "iter/sec",
            "range": "stddev: 0.0011132681289426226",
            "extra": "mean: 29.57878669697064 msec\nrounds: 33"
          },
          {
            "name": "Mosaic-Z5",
            "value": 32.37167720502467,
            "unit": "iter/sec",
            "range": "stddev: 0.0008222612369382531",
            "extra": "mean: 30.891201393938953 msec\nrounds: 33"
          },
          {
            "name": "Mosaic-Z6",
            "value": 32.60299854110482,
            "unit": "iter/sec",
            "range": "stddev: 0.0009053620212722445",
            "extra": "mean: 30.672025419356203 msec\nrounds: 31"
          },
          {
            "name": "Search-Z0",
            "value": 38.3155568272913,
            "unit": "iter/sec",
            "range": "stddev: 0.0010192078515418323",
            "extra": "mean: 26.099059567567675 msec\nrounds: 37"
          },
          {
            "name": "Search-Z1",
            "value": 66.19618025753955,
            "unit": "iter/sec",
            "range": "stddev: 0.00124003803932768",
            "extra": "mean: 15.106611833333133 msec\nrounds: 66"
          },
          {
            "name": "Search-Z2",
            "value": 69.01887690643296,
            "unit": "iter/sec",
            "range": "stddev: 0.0011070090182370752",
            "extra": "mean: 14.488789803920936 msec\nrounds: 51"
          },
          {
            "name": "Search-Z3",
            "value": 81.81017072128353,
            "unit": "iter/sec",
            "range": "stddev: 0.004640902446768674",
            "extra": "mean: 12.223419058821774 msec\nrounds: 85"
          },
          {
            "name": "Search-Z4",
            "value": 92.47008010104398,
            "unit": "iter/sec",
            "range": "stddev: 0.0007248390731696918",
            "extra": "mean: 10.814308789473085 msec\nrounds: 95"
          },
          {
            "name": "Search-Z5",
            "value": 95.26681462513402,
            "unit": "iter/sec",
            "range": "stddev: 0.0005415255684209729",
            "extra": "mean: 10.496834642103929 msec\nrounds: 95"
          },
          {
            "name": "Search-Z6",
            "value": 89.61106854010737,
            "unit": "iter/sec",
            "range": "stddev: 0.0015915445440008536",
            "extra": "mean: 11.159335741571125 msec\nrounds: 89"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "vincentsarago",
            "username": "vincentsarago",
            "email": "vincent.sarago@gmail.com"
          },
          "committer": {
            "name": "vincentsarago",
            "username": "vincentsarago",
            "email": "vincent.sarago@gmail.com"
          },
          "id": "2a517015a965755b22aef0f2ea4b79042a9a2626",
          "message": "fix: bench names",
          "timestamp": "2026-08-06T15:18:35Z",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/2a517015a965755b22aef0f2ea4b79042a9a2626"
        },
        "date": 1786029890818,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 4.7578507603981315,
            "unit": "iter/sec",
            "range": "stddev: 0.015203863177760719",
            "extra": "mean: 210.17893380000032 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 10.937981120202805,
            "unit": "iter/sec",
            "range": "stddev: 0.0015522738112141784",
            "extra": "mean: 91.42454983332964 msec\nrounds: 12"
          },
          {
            "name": "Mosaic-Z2",
            "value": 14.09800133639426,
            "unit": "iter/sec",
            "range": "stddev: 0.01263345685860644",
            "extra": "mean: 70.93204037500556 msec\nrounds: 16"
          },
          {
            "name": "Mosaic-Z3",
            "value": 22.946718410169545,
            "unit": "iter/sec",
            "range": "stddev: 0.008193278795016292",
            "extra": "mean: 43.57921608332541 msec\nrounds: 24"
          },
          {
            "name": "Mosaic-Z4",
            "value": 32.311935319962835,
            "unit": "iter/sec",
            "range": "stddev: 0.0005237212749770901",
            "extra": "mean: 30.948316468750292 msec\nrounds: 32"
          },
          {
            "name": "Mosaic-Z5",
            "value": 29.028925018317892,
            "unit": "iter/sec",
            "range": "stddev: 0.007211985375418638",
            "extra": "mean: 34.448399290327764 msec\nrounds: 31"
          },
          {
            "name": "Mosaic-Z6",
            "value": 27.59527755944746,
            "unit": "iter/sec",
            "range": "stddev: 0.010556806926992558",
            "extra": "mean: 36.238084499992354 msec\nrounds: 30"
          },
          {
            "name": "Search-Z0",
            "value": 34.237438821117465,
            "unit": "iter/sec",
            "range": "stddev: 0.0010176100474286194",
            "extra": "mean: 29.20779224242689 msec\nrounds: 33"
          },
          {
            "name": "Search-Z1",
            "value": 59.8279886060441,
            "unit": "iter/sec",
            "range": "stddev: 0.0010696706891976597",
            "extra": "mean: 16.714584984375946 msec\nrounds: 64"
          },
          {
            "name": "Search-Z2",
            "value": 75.50199993528533,
            "unit": "iter/sec",
            "range": "stddev: 0.0009474037052908359",
            "extra": "mean: 13.244682271424933 msec\nrounds: 70"
          },
          {
            "name": "Search-Z3",
            "value": 87.77338349797941,
            "unit": "iter/sec",
            "range": "stddev: 0.004364867783815168",
            "extra": "mean: 11.392975411766148 msec\nrounds: 85"
          },
          {
            "name": "Search-Z4",
            "value": 89.75909634668926,
            "unit": "iter/sec",
            "range": "stddev: 0.0006933734205887431",
            "extra": "mean: 11.140932125002223 msec\nrounds: 96"
          },
          {
            "name": "Search-Z5",
            "value": 85.82431222594008,
            "unit": "iter/sec",
            "range": "stddev: 0.0012464192281575904",
            "extra": "mean: 11.65171003488396 msec\nrounds: 86"
          },
          {
            "name": "Search-Z6",
            "value": 90.82360281764575,
            "unit": "iter/sec",
            "range": "stddev: 0.0006077620040250392",
            "extra": "mean: 11.010353795453202 msec\nrounds: 88"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "a4951aa1d9a055f2e8b886958288354d46ee92d1",
          "message": "fix: cache",
          "timestamp": "2026-08-11T16:47:39+02:00",
          "tree_id": "1b10609587f835372c195e90419cce632396f223",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/a4951aa1d9a055f2e8b886958288354d46ee92d1"
        },
        "date": 1786459780956,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 4.33238952689606,
            "unit": "iter/sec",
            "range": "stddev: 0.02034003998402436",
            "extra": "mean: 230.81950360000292 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 10.650657800202373,
            "unit": "iter/sec",
            "range": "stddev: 0.012215727948257012",
            "extra": "mean: 93.89091441666626 msec\nrounds: 12"
          },
          {
            "name": "Mosaic-Z2",
            "value": 15.721561770985469,
            "unit": "iter/sec",
            "range": "stddev: 0.0013444105801169882",
            "extra": "mean: 63.60691224999826 msec\nrounds: 16"
          },
          {
            "name": "Mosaic-Z3",
            "value": 24.474286213560404,
            "unit": "iter/sec",
            "range": "stddev: 0.0012480135849065215",
            "extra": "mean: 40.85921000000125 msec\nrounds: 13"
          },
          {
            "name": "Mosaic-Z4",
            "value": 33.39679703754657,
            "unit": "iter/sec",
            "range": "stddev: 0.0008984321467312141",
            "extra": "mean: 29.942991205885505 msec\nrounds: 34"
          },
          {
            "name": "Mosaic-Z5",
            "value": 31.667325692502494,
            "unit": "iter/sec",
            "range": "stddev: 0.0006273999648759781",
            "extra": "mean: 31.578290181818492 msec\nrounds: 33"
          },
          {
            "name": "Mosaic-Z6",
            "value": 30.588464210536323,
            "unit": "iter/sec",
            "range": "stddev: 0.006819569246629647",
            "extra": "mean: 32.692063031250385 msec\nrounds: 32"
          },
          {
            "name": "Search-Z0",
            "value": 38.7433876243369,
            "unit": "iter/sec",
            "range": "stddev: 0.0009292764709884658",
            "extra": "mean: 25.810856027773983 msec\nrounds: 36"
          },
          {
            "name": "Search-Z1",
            "value": 70.66091385417174,
            "unit": "iter/sec",
            "range": "stddev: 0.0007880565033883692",
            "extra": "mean: 14.152095486109554 msec\nrounds: 72"
          },
          {
            "name": "Search-Z2",
            "value": 72.0021271753322,
            "unit": "iter/sec",
            "range": "stddev: 0.004441176414118388",
            "extra": "mean: 13.888478566263778 msec\nrounds: 83"
          },
          {
            "name": "Search-Z3",
            "value": 79.5989566421643,
            "unit": "iter/sec",
            "range": "stddev: 0.0009966181608178817",
            "extra": "mean: 12.562978739727486 msec\nrounds: 73"
          },
          {
            "name": "Search-Z4",
            "value": 91.16370589082251,
            "unit": "iter/sec",
            "range": "stddev: 0.000683968145516374",
            "extra": "mean: 10.96927763333358 msec\nrounds: 90"
          },
          {
            "name": "Search-Z5",
            "value": 87.87853747021812,
            "unit": "iter/sec",
            "range": "stddev: 0.004025487992413639",
            "extra": "mean: 11.37934277000113 msec\nrounds: 100"
          },
          {
            "name": "Search-Z6",
            "value": 88.08155892217103,
            "unit": "iter/sec",
            "range": "stddev: 0.004110665922564828",
            "extra": "mean: 11.353114230001324 msec\nrounds: 100"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ce77e39af67ba424e78aacabe8102a297c4e5dd9",
          "message": "Merge pull request #96 from developmentseed/dependabot/uv/all-ac73a126f9\n\nchore(deps): bump the all group with 4 updates",
          "timestamp": "2026-08-20T10:31:20+02:00",
          "tree_id": "5c63b8f17c72e7744449d957f6f4f09b81bf621b",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/ce77e39af67ba424e78aacabe8102a297c4e5dd9"
        },
        "date": 1787214789170,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 4.858699287875337,
            "unit": "iter/sec",
            "range": "stddev: 0.019544397034015542",
            "extra": "mean: 205.81640079999488 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 11.380150470701162,
            "unit": "iter/sec",
            "range": "stddev: 0.0013751506785972432",
            "extra": "mean: 87.87230033333533 msec\nrounds: 12"
          },
          {
            "name": "Mosaic-Z2",
            "value": 14.052821813383341,
            "unit": "iter/sec",
            "range": "stddev: 0.015306843776402982",
            "extra": "mean: 71.16008537499852 msec\nrounds: 16"
          },
          {
            "name": "Mosaic-Z3",
            "value": 23.191587709829307,
            "unit": "iter/sec",
            "range": "stddev: 0.007655148727769612",
            "extra": "mean: 43.1190831999902 msec\nrounds: 25"
          },
          {
            "name": "Mosaic-Z4",
            "value": 33.18974106994016,
            "unit": "iter/sec",
            "range": "stddev: 0.0006971847177030259",
            "extra": "mean: 30.129792151518068 msec\nrounds: 33"
          },
          {
            "name": "Mosaic-Z5",
            "value": 31.927949617407513,
            "unit": "iter/sec",
            "range": "stddev: 0.00043606482959516975",
            "extra": "mean: 31.320520483870588 msec\nrounds: 31"
          },
          {
            "name": "Mosaic-Z6",
            "value": 31.38646533873952,
            "unit": "iter/sec",
            "range": "stddev: 0.0007005365446119421",
            "extra": "mean: 31.860867071441945 msec\nrounds: 14"
          },
          {
            "name": "Search-Z0",
            "value": 37.506368514388775,
            "unit": "iter/sec",
            "range": "stddev: 0.001272711054448957",
            "extra": "mean: 26.662138714292333 msec\nrounds: 35"
          },
          {
            "name": "Search-Z1",
            "value": 61.847456616693684,
            "unit": "iter/sec",
            "range": "stddev: 0.005118386970654853",
            "extra": "mean: 16.168813637682927 msec\nrounds: 69"
          },
          {
            "name": "Search-Z2",
            "value": 72.4768595634615,
            "unit": "iter/sec",
            "range": "stddev: 0.0009782788372637377",
            "extra": "mean: 13.797507315067776 msec\nrounds: 73"
          },
          {
            "name": "Search-Z3",
            "value": 84.11812967777479,
            "unit": "iter/sec",
            "range": "stddev: 0.0007089493819449528",
            "extra": "mean: 11.888043681316114 msec\nrounds: 91"
          },
          {
            "name": "Search-Z4",
            "value": 91.92315122901968,
            "unit": "iter/sec",
            "range": "stddev: 0.0005022467881516503",
            "extra": "mean: 10.878652294116577 msec\nrounds: 85"
          },
          {
            "name": "Search-Z5",
            "value": 89.87203455629854,
            "unit": "iter/sec",
            "range": "stddev: 0.0009910454766084793",
            "extra": "mean: 11.126931808510133 msec\nrounds: 94"
          },
          {
            "name": "Search-Z6",
            "value": 89.33576624404067,
            "unit": "iter/sec",
            "range": "stddev: 0.0008911825411179905",
            "extra": "mean: 11.19372499999917 msec\nrounds: 63"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "11a4efd6c03928a957b501708777c1cf8469c5d9",
          "message": "ci: update lockfile",
          "timestamp": "2026-08-20T10:38:00+02:00",
          "tree_id": "08435ff2afaebf696eb9dd16f87070877f95d273",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/11a4efd6c03928a957b501708777c1cf8469c5d9"
        },
        "date": 1787215232104,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 5.491690260963482,
            "unit": "iter/sec",
            "range": "stddev: 0.0452485422371208",
            "extra": "mean: 182.09329959999536 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 14.604033593577121,
            "unit": "iter/sec",
            "range": "stddev: 0.006865821388783135",
            "extra": "mean: 68.47423306666465 msec\nrounds: 15"
          },
          {
            "name": "Mosaic-Z2",
            "value": 16.877043229786963,
            "unit": "iter/sec",
            "range": "stddev: 0.015034491707313",
            "extra": "mean: 59.25208499999931 msec\nrounds: 13"
          },
          {
            "name": "Mosaic-Z3",
            "value": 31.39243058454244,
            "unit": "iter/sec",
            "range": "stddev: 0.002569833035074417",
            "extra": "mean: 31.854812812500022 msec\nrounds: 32"
          },
          {
            "name": "Mosaic-Z4",
            "value": 34.979447572436335,
            "unit": "iter/sec",
            "range": "stddev: 0.017252491285075677",
            "extra": "mean: 28.588215921054054 msec\nrounds: 38"
          },
          {
            "name": "Mosaic-Z5",
            "value": 28.152153928557908,
            "unit": "iter/sec",
            "range": "stddev: 0.03150392920797831",
            "extra": "mean: 35.52126073684142 msec\nrounds: 38"
          },
          {
            "name": "Mosaic-Z6",
            "value": 20.86761553403673,
            "unit": "iter/sec",
            "range": "stddev: 0.05956301869745017",
            "extra": "mean: 47.9211435714311 msec\nrounds: 7"
          },
          {
            "name": "Search-Z0",
            "value": 37.69925881040771,
            "unit": "iter/sec",
            "range": "stddev: 0.015425835972673002",
            "extra": "mean: 26.525720439997826 msec\nrounds: 50"
          },
          {
            "name": "Search-Z1",
            "value": 59.44141582335149,
            "unit": "iter/sec",
            "range": "stddev: 0.020486056959726676",
            "extra": "mean: 16.823287032257248 msec\nrounds: 62"
          },
          {
            "name": "Search-Z2",
            "value": 69.33780273071785,
            "unit": "iter/sec",
            "range": "stddev: 0.019929918768538783",
            "extra": "mean: 14.422147235954776 msec\nrounds: 89"
          },
          {
            "name": "Search-Z3",
            "value": 57.070642276570744,
            "unit": "iter/sec",
            "range": "stddev: 0.022508870792946188",
            "extra": "mean: 17.52214378723631 msec\nrounds: 94"
          },
          {
            "name": "Search-Z4",
            "value": 62.37280654766605,
            "unit": "iter/sec",
            "range": "stddev: 0.019827888069174453",
            "extra": "mean: 16.032627924731717 msec\nrounds: 93"
          },
          {
            "name": "Search-Z5",
            "value": 70.31198509333723,
            "unit": "iter/sec",
            "range": "stddev: 0.014278407212318905",
            "extra": "mean: 14.22232637398201 msec\nrounds: 123"
          },
          {
            "name": "Search-Z6",
            "value": 69.28031893625224,
            "unit": "iter/sec",
            "range": "stddev: 0.014639399270158846",
            "extra": "mean: 14.434113689923143 msec\nrounds: 129"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a6d0ac94205d104bcf34a5662558da7ce3cf855a",
          "message": "Merge pull request #97 from developmentseed/refactor/docker-image-with-wolfi\n\nrefactor: use wolfi docker image",
          "timestamp": "2026-08-21T09:12:43+02:00",
          "tree_id": "2e3c35f5d71812e466b6e5e31873afc83feeee98",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/a6d0ac94205d104bcf34a5662558da7ce3cf855a"
        },
        "date": 1787296450871,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 4.597304893449029,
            "unit": "iter/sec",
            "range": "stddev: 0.017729690914231672",
            "extra": "mean: 217.51874699999973 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 10.346753078032824,
            "unit": "iter/sec",
            "range": "stddev: 0.01254508529665259",
            "extra": "mean: 96.64867736363578 msec\nrounds: 11"
          },
          {
            "name": "Mosaic-Z2",
            "value": 14.17216032352715,
            "unit": "iter/sec",
            "range": "stddev: 0.010532646876816248",
            "extra": "mean: 70.56087266666775 msec\nrounds: 15"
          },
          {
            "name": "Mosaic-Z3",
            "value": 24.074281605155896,
            "unit": "iter/sec",
            "range": "stddev: 0.001087168770740529",
            "extra": "mean: 41.53810345833264 msec\nrounds: 24"
          },
          {
            "name": "Mosaic-Z4",
            "value": 33.690635096370556,
            "unit": "iter/sec",
            "range": "stddev: 0.0007143027929107689",
            "extra": "mean: 29.681838799997234 msec\nrounds: 15"
          },
          {
            "name": "Mosaic-Z5",
            "value": 31.262916560960086,
            "unit": "iter/sec",
            "range": "stddev: 0.000999816734484986",
            "extra": "mean: 31.9867789062509 msec\nrounds: 32"
          },
          {
            "name": "Mosaic-Z6",
            "value": 31.43729297196913,
            "unit": "iter/sec",
            "range": "stddev: 0.0007557085212113781",
            "extra": "mean: 31.809354606061152 msec\nrounds: 33"
          },
          {
            "name": "Search-Z0",
            "value": 38.48343697619611,
            "unit": "iter/sec",
            "range": "stddev: 0.0011075782897541145",
            "extra": "mean: 25.98520502777725 msec\nrounds: 36"
          },
          {
            "name": "Search-Z1",
            "value": 66.70381469777332,
            "unit": "iter/sec",
            "range": "stddev: 0.004793580967057416",
            "extra": "mean: 14.991646347826963 msec\nrounds: 69"
          },
          {
            "name": "Search-Z2",
            "value": 80.29981968553848,
            "unit": "iter/sec",
            "range": "stddev: 0.0006468406950351814",
            "extra": "mean: 12.453328088607078 msec\nrounds: 79"
          },
          {
            "name": "Search-Z3",
            "value": 88.4429609914159,
            "unit": "iter/sec",
            "range": "stddev: 0.0007813299030592954",
            "extra": "mean: 11.306722307692278 msec\nrounds: 78"
          },
          {
            "name": "Search-Z4",
            "value": 92.73318822598085,
            "unit": "iter/sec",
            "range": "stddev: 0.0041402534470526805",
            "extra": "mean: 10.78362578846213 msec\nrounds: 104"
          },
          {
            "name": "Search-Z5",
            "value": 89.08812200951328,
            "unit": "iter/sec",
            "range": "stddev: 0.0040344742982022785",
            "extra": "mean: 11.224840948978754 msec\nrounds: 98"
          },
          {
            "name": "Search-Z6",
            "value": 92.94586219543204,
            "unit": "iter/sec",
            "range": "stddev: 0.0009586408372062337",
            "extra": "mean: 10.758951247311646 msec\nrounds: 93"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "31e6b4e65c1e2dcd1694033fc236b33e8a805f06",
          "message": "Merge pull request #98 from developmentseed/feat/release-please\n\nci: setup release please",
          "timestamp": "2026-08-24T09:05:34+02:00",
          "tree_id": "ea6adae85e898726fbf86cd01e166212b24ed010",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/31e6b4e65c1e2dcd1694033fc236b33e8a805f06"
        },
        "date": 1787555233056,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 4.594329042872586,
            "unit": "iter/sec",
            "range": "stddev: 0.020658041734541752",
            "extra": "mean: 217.65963880000072 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 10.837917717209017,
            "unit": "iter/sec",
            "range": "stddev: 0.001823364393931655",
            "extra": "mean: 92.26864662500134 msec\nrounds: 8"
          },
          {
            "name": "Mosaic-Z2",
            "value": 14.123218824836213,
            "unit": "iter/sec",
            "range": "stddev: 0.010485047127047866",
            "extra": "mean: 70.80538879999949 msec\nrounds: 15"
          },
          {
            "name": "Mosaic-Z3",
            "value": 24.36718208812801,
            "unit": "iter/sec",
            "range": "stddev: 0.0013153957948487816",
            "extra": "mean: 41.038803599994935 msec\nrounds: 25"
          },
          {
            "name": "Mosaic-Z4",
            "value": 33.53427934890251,
            "unit": "iter/sec",
            "range": "stddev: 0.0028405195136314756",
            "extra": "mean: 29.820232294114515 msec\nrounds: 34"
          },
          {
            "name": "Mosaic-Z5",
            "value": 30.41635354910937,
            "unit": "iter/sec",
            "range": "stddev: 0.0071321540089745875",
            "extra": "mean: 32.87705077419714 msec\nrounds: 31"
          },
          {
            "name": "Mosaic-Z6",
            "value": 32.01088898404981,
            "unit": "iter/sec",
            "range": "stddev: 0.0005979413054392347",
            "extra": "mean: 31.23936984375142 msec\nrounds: 32"
          },
          {
            "name": "Search-Z0",
            "value": 38.677098839139894,
            "unit": "iter/sec",
            "range": "stddev: 0.0012545853294714435",
            "extra": "mean: 25.855093324322308 msec\nrounds: 37"
          },
          {
            "name": "Search-Z1",
            "value": 69.20990450463488,
            "unit": "iter/sec",
            "range": "stddev: 0.005004464513261314",
            "extra": "mean: 14.448799014497 msec\nrounds: 69"
          },
          {
            "name": "Search-Z2",
            "value": 79.84739067921187,
            "unit": "iter/sec",
            "range": "stddev: 0.0007021206710233706",
            "extra": "mean: 12.523890780821073 msec\nrounds: 73"
          },
          {
            "name": "Search-Z3",
            "value": 91.66480883519552,
            "unit": "iter/sec",
            "range": "stddev: 0.0005068806548823041",
            "extra": "mean: 10.909312010871082 msec\nrounds: 92"
          },
          {
            "name": "Search-Z4",
            "value": 93.60475137572412,
            "unit": "iter/sec",
            "range": "stddev: 0.003934866239104598",
            "extra": "mean: 10.683218376234526 msec\nrounds: 101"
          },
          {
            "name": "Search-Z5",
            "value": 93.72431489790578,
            "unit": "iter/sec",
            "range": "stddev: 0.004349056444084169",
            "extra": "mean: 10.669589861385527 msec\nrounds: 101"
          },
          {
            "name": "Search-Z6",
            "value": 98.35407085203634,
            "unit": "iter/sec",
            "range": "stddev: 0.0004403625931088497",
            "extra": "mean: 10.167347333334051 msec\nrounds: 105"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0d3ac27fda802933d0370431241f3d4f6cfb340b",
          "message": "Merge pull request #100 from developmentseed/dependabot/github_actions/astral-sh/setup-uv-10.0.1\n\nchore(deps): bump astral-sh/setup-uv from 9.0.0 to 10.0.1",
          "timestamp": "2026-08-24T10:10:30+02:00",
          "tree_id": "ee7d8ec7bca5d8f2fe4494139c957adcc7ab9fe7",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/0d3ac27fda802933d0370431241f3d4f6cfb340b"
        },
        "date": 1787559125486,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 4.632745292394769,
            "unit": "iter/sec",
            "range": "stddev: 0.01789513503641835",
            "extra": "mean: 215.85473340000476 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 11.029743711331507,
            "unit": "iter/sec",
            "range": "stddev: 0.0013423881656542832",
            "extra": "mean: 90.66393799999548 msec\nrounds: 11"
          },
          {
            "name": "Mosaic-Z2",
            "value": 14.25556779212326,
            "unit": "iter/sec",
            "range": "stddev: 0.01009516657314718",
            "extra": "mean: 70.14803019999931 msec\nrounds: 15"
          },
          {
            "name": "Mosaic-Z3",
            "value": 22.356140431694524,
            "unit": "iter/sec",
            "range": "stddev: 0.01145154748843439",
            "extra": "mean: 44.73044008000102 msec\nrounds: 25"
          },
          {
            "name": "Mosaic-Z4",
            "value": 33.94782224658786,
            "unit": "iter/sec",
            "range": "stddev: 0.000494109941424692",
            "extra": "mean: 29.456970545452627 msec\nrounds: 33"
          },
          {
            "name": "Mosaic-Z5",
            "value": 32.14425706112744,
            "unit": "iter/sec",
            "range": "stddev: 0.0004446244592879219",
            "extra": "mean: 31.109756187500004 msec\nrounds: 32"
          },
          {
            "name": "Mosaic-Z6",
            "value": 31.888195077278603,
            "unit": "iter/sec",
            "range": "stddev: 0.00043218780554105633",
            "extra": "mean: 31.35956731249845 msec\nrounds: 32"
          },
          {
            "name": "Search-Z0",
            "value": 39.23344975536092,
            "unit": "iter/sec",
            "range": "stddev: 0.0008783312559746878",
            "extra": "mean: 25.488454526315476 msec\nrounds: 38"
          },
          {
            "name": "Search-Z1",
            "value": 73.08913550114606,
            "unit": "iter/sec",
            "range": "stddev: 0.0005743992085331212",
            "extra": "mean: 13.681924038960888 msec\nrounds: 77"
          },
          {
            "name": "Search-Z2",
            "value": 74.9219839542347,
            "unit": "iter/sec",
            "range": "stddev: 0.006239008079026225",
            "extra": "mean: 13.34721729487088 msec\nrounds: 78"
          },
          {
            "name": "Search-Z3",
            "value": 92.30138164061235,
            "unit": "iter/sec",
            "range": "stddev: 0.0005611174850198723",
            "extra": "mean: 10.834074010870523 msec\nrounds: 92"
          },
          {
            "name": "Search-Z4",
            "value": 99.72033795581211,
            "unit": "iter/sec",
            "range": "stddev: 0.00046624356438972574",
            "extra": "mean: 10.028044634617244 msec\nrounds: 104"
          },
          {
            "name": "Search-Z5",
            "value": 96.72918130205053,
            "unit": "iter/sec",
            "range": "stddev: 0.0008621043042644232",
            "extra": "mean: 10.338141877551497 msec\nrounds: 98"
          },
          {
            "name": "Search-Z6",
            "value": 97.83107196132572,
            "unit": "iter/sec",
            "range": "stddev: 0.0005349653478467546",
            "extra": "mean: 10.221701346534534 msec\nrounds: 101"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "59164748c07f01ffbc5a63f38b2763a42a2fe4dd",
          "message": "ci: fix release-please config",
          "timestamp": "2026-08-24T10:20:41+02:00",
          "tree_id": "c77ef50048d0f389af04fa4f2ca65d8cb8f085e8",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/59164748c07f01ffbc5a63f38b2763a42a2fe4dd"
        },
        "date": 1787559742537,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 4.316841316511635,
            "unit": "iter/sec",
            "range": "stddev: 0.0243829053319873",
            "extra": "mean: 231.6508592000048 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 10.149743561603104,
            "unit": "iter/sec",
            "range": "stddev: 0.0024827118471993826",
            "extra": "mean: 98.52465670000186 msec\nrounds: 10"
          },
          {
            "name": "Mosaic-Z2",
            "value": 13.375135076938466,
            "unit": "iter/sec",
            "range": "stddev: 0.013620211565427875",
            "extra": "mean: 74.7656000666647 msec\nrounds: 15"
          },
          {
            "name": "Mosaic-Z3",
            "value": 23.089056222579924,
            "unit": "iter/sec",
            "range": "stddev: 0.0008321345076979782",
            "extra": "mean: 43.310561954544106 msec\nrounds: 22"
          },
          {
            "name": "Mosaic-Z4",
            "value": 30.60575466093619,
            "unit": "iter/sec",
            "range": "stddev: 0.006627112071798732",
            "extra": "mean: 32.67359393938929 msec\nrounds: 33"
          },
          {
            "name": "Mosaic-Z5",
            "value": 29.22765479611193,
            "unit": "iter/sec",
            "range": "stddev: 0.0012936470398154497",
            "extra": "mean: 34.21417171428435 msec\nrounds: 28"
          },
          {
            "name": "Mosaic-Z6",
            "value": 28.559641300272357,
            "unit": "iter/sec",
            "range": "stddev: 0.000720879018260892",
            "extra": "mean: 35.014445366667246 msec\nrounds: 30"
          },
          {
            "name": "Search-Z0",
            "value": 34.243626537343346,
            "unit": "iter/sec",
            "range": "stddev: 0.007557512667182613",
            "extra": "mean: 29.202514485709635 msec\nrounds: 35"
          },
          {
            "name": "Search-Z1",
            "value": 61.736912719026954,
            "unit": "iter/sec",
            "range": "stddev: 0.0006421885405037316",
            "extra": "mean: 16.19776493442643 msec\nrounds: 61"
          },
          {
            "name": "Search-Z2",
            "value": 68.3128109320933,
            "unit": "iter/sec",
            "range": "stddev: 0.0009915857829887673",
            "extra": "mean: 14.638542703125701 msec\nrounds: 64"
          },
          {
            "name": "Search-Z3",
            "value": 73.72335809946306,
            "unit": "iter/sec",
            "range": "stddev: 0.0008547036130433073",
            "extra": "mean: 13.564222056337437 msec\nrounds: 71"
          },
          {
            "name": "Search-Z4",
            "value": 78.7449702066063,
            "unit": "iter/sec",
            "range": "stddev: 0.0010866947367391192",
            "extra": "mean: 12.699223802818905 msec\nrounds: 71"
          },
          {
            "name": "Search-Z5",
            "value": 79.1715194792039,
            "unit": "iter/sec",
            "range": "stddev: 0.0012642051354250239",
            "extra": "mean: 12.630804695654117 msec\nrounds: 92"
          },
          {
            "name": "Search-Z6",
            "value": 83.77293838291847,
            "unit": "iter/sec",
            "range": "stddev: 0.0011087982886430502",
            "extra": "mean: 11.93702906097302 msec\nrounds: 82"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "09891f79fdd96a567595b8b8875e3211b974ef85",
          "message": "Merge pull request #102 from developmentseed/release-please--branches--main--components--titiler.stacapi\n\nchore: release 2.1.1",
          "timestamp": "2026-08-24T15:18:39+02:00",
          "tree_id": "908543b16b13fad6acdf21ecd19d0d556d5c632b",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/09891f79fdd96a567595b8b8875e3211b974ef85"
        },
        "date": 1787577610462,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 4.231230533843151,
            "unit": "iter/sec",
            "range": "stddev: 0.006444999496382015",
            "extra": "mean: 236.3378671999982 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 9.166657209731989,
            "unit": "iter/sec",
            "range": "stddev: 0.013103464573710396",
            "extra": "mean: 109.09102163636351 msec\nrounds: 11"
          },
          {
            "name": "Mosaic-Z2",
            "value": 12.99447048710627,
            "unit": "iter/sec",
            "range": "stddev: 0.011630674154447684",
            "extra": "mean: 76.9558098571425 msec\nrounds: 14"
          },
          {
            "name": "Mosaic-Z3",
            "value": 21.029855581252555,
            "unit": "iter/sec",
            "range": "stddev: 0.008958617501873692",
            "extra": "mean: 47.55144399999913 msec\nrounds: 22"
          },
          {
            "name": "Mosaic-Z4",
            "value": 29.369746655706848,
            "unit": "iter/sec",
            "range": "stddev: 0.0007334063374072748",
            "extra": "mean: 34.048642357140984 msec\nrounds: 14"
          },
          {
            "name": "Mosaic-Z5",
            "value": 27.718358802857605,
            "unit": "iter/sec",
            "range": "stddev: 0.0009530154864963741",
            "extra": "mean: 36.07717206896484 msec\nrounds: 29"
          },
          {
            "name": "Mosaic-Z6",
            "value": 28.08270159039575,
            "unit": "iter/sec",
            "range": "stddev: 0.0008007563288275389",
            "extra": "mean: 35.609109642855685 msec\nrounds: 28"
          },
          {
            "name": "Search-Z0",
            "value": 32.47546638608354,
            "unit": "iter/sec",
            "range": "stddev: 0.0010158072947640368",
            "extra": "mean: 30.79247540625074 msec\nrounds: 32"
          },
          {
            "name": "Search-Z1",
            "value": 59.04463547907213,
            "unit": "iter/sec",
            "range": "stddev: 0.0007180682133319693",
            "extra": "mean: 16.93633963333454 msec\nrounds: 60"
          },
          {
            "name": "Search-Z2",
            "value": 64.9145337301337,
            "unit": "iter/sec",
            "range": "stddev: 0.0005444191831955243",
            "extra": "mean: 15.404870720588637 msec\nrounds: 68"
          },
          {
            "name": "Search-Z3",
            "value": 69.3562218783198,
            "unit": "iter/sec",
            "range": "stddev: 0.0006419737423082894",
            "extra": "mean: 14.418317101447995 msec\nrounds: 69"
          },
          {
            "name": "Search-Z4",
            "value": 73.60908094238795,
            "unit": "iter/sec",
            "range": "stddev: 0.0004576915216401593",
            "extra": "mean: 13.585280337662088 msec\nrounds: 77"
          },
          {
            "name": "Search-Z5",
            "value": 69.56800442780809,
            "unit": "iter/sec",
            "range": "stddev: 0.005241188844045555",
            "extra": "mean: 14.3744241081073 msec\nrounds: 74"
          },
          {
            "name": "Search-Z6",
            "value": 74.51513682647811,
            "unit": "iter/sec",
            "range": "stddev: 0.0004207868008909259",
            "extra": "mean: 13.420092112676109 msec\nrounds: 71"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2a048371be61356da7bcc518f5c390bcf2072518",
          "message": "Merge pull request #105 from developmentseed/dependabot/uv/all-0fc7f210f0\n\nchore(deps): bump the all group with 2 updates",
          "timestamp": "2026-09-04T08:46:10+02:00",
          "tree_id": "6861a7647129d6a8722e67300f8aff28d77becdb",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/2a048371be61356da7bcc518f5c390bcf2072518"
        },
        "date": 1788504503223,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 4.8886267481207515,
            "unit": "iter/sec",
            "range": "stddev: 0.0009164962612206943",
            "extra": "mean: 204.5564228000046 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 10.14656475185331,
            "unit": "iter/sec",
            "range": "stddev: 0.015430187458301962",
            "extra": "mean: 98.55552341666633 msec\nrounds: 12"
          },
          {
            "name": "Mosaic-Z2",
            "value": 14.858111469033098,
            "unit": "iter/sec",
            "range": "stddev: 0.0012785213289594536",
            "extra": "mean: 67.30330446666623 msec\nrounds: 15"
          },
          {
            "name": "Mosaic-Z3",
            "value": 23.949157883223833,
            "unit": "iter/sec",
            "range": "stddev: 0.001401811265001235",
            "extra": "mean: 41.75512161538218 msec\nrounds: 26"
          },
          {
            "name": "Mosaic-Z4",
            "value": 33.14756504050216,
            "unit": "iter/sec",
            "range": "stddev: 0.0006621486553113012",
            "extra": "mean: 30.168128451611018 msec\nrounds: 31"
          },
          {
            "name": "Mosaic-Z5",
            "value": 28.526196949620182,
            "unit": "iter/sec",
            "range": "stddev: 0.009638351898094187",
            "extra": "mean: 35.05549659374818 msec\nrounds: 32"
          },
          {
            "name": "Mosaic-Z6",
            "value": 31.04925812660359,
            "unit": "iter/sec",
            "range": "stddev: 0.0006276414833816754",
            "extra": "mean: 32.20688867742 msec\nrounds: 31"
          },
          {
            "name": "Search-Z0",
            "value": 39.45040670568276,
            "unit": "iter/sec",
            "range": "stddev: 0.0007952329085017038",
            "extra": "mean: 25.34828113333371 msec\nrounds: 15"
          },
          {
            "name": "Search-Z1",
            "value": 69.50482224959579,
            "unit": "iter/sec",
            "range": "stddev: 0.004665900290146944",
            "extra": "mean: 14.387490934210907 msec\nrounds: 76"
          },
          {
            "name": "Search-Z2",
            "value": 76.24985466308348,
            "unit": "iter/sec",
            "range": "stddev: 0.004822508026198673",
            "extra": "mean: 13.11477909588924 msec\nrounds: 73"
          },
          {
            "name": "Search-Z3",
            "value": 88.52696401249725,
            "unit": "iter/sec",
            "range": "stddev: 0.0005298131458015416",
            "extra": "mean: 11.295993386363406 msec\nrounds: 88"
          },
          {
            "name": "Search-Z4",
            "value": 95.10565815599651,
            "unit": "iter/sec",
            "range": "stddev: 0.0006111878162588045",
            "extra": "mean: 10.514621520832712 msec\nrounds: 96"
          },
          {
            "name": "Search-Z5",
            "value": 94.02270002012571,
            "unit": "iter/sec",
            "range": "stddev: 0.0005042221652876876",
            "extra": "mean: 10.635729454546066 msec\nrounds: 99"
          },
          {
            "name": "Search-Z6",
            "value": 95.94511939171065,
            "unit": "iter/sec",
            "range": "stddev: 0.0005984921112479858",
            "extra": "mean: 10.422624999999707 msec\nrounds: 88"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c2f43156dfc5855b071d7db77d5c3efb25231e75",
          "message": "Merge pull request #108 from developmentseed/dependabot/uv/all-d9f65184a5\n\nchore(deps): bump pydantic from 2.13.4 to 2.13.5 in the all group",
          "timestamp": "2026-09-11T06:50:11+02:00",
          "tree_id": "e67f2352da681e3a38b57953583670eca0dea347",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/c2f43156dfc5855b071d7db77d5c3efb25231e75"
        },
        "date": 1789102307620,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 4.405038008139194,
            "unit": "iter/sec",
            "range": "stddev: 0.02158579214232601",
            "extra": "mean: 227.01279720000116 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 10.6540153475817,
            "unit": "iter/sec",
            "range": "stddev: 0.006302043651195882",
            "extra": "mean: 93.8613252727278 msec\nrounds: 11"
          },
          {
            "name": "Mosaic-Z2",
            "value": 14.930827803993875,
            "unit": "iter/sec",
            "range": "stddev: 0.0019075232143997997",
            "extra": "mean: 66.97552293333047 msec\nrounds: 15"
          },
          {
            "name": "Mosaic-Z3",
            "value": 22.11992439466613,
            "unit": "iter/sec",
            "range": "stddev: 0.010702002830394906",
            "extra": "mean: 45.20811111999706 msec\nrounds: 25"
          },
          {
            "name": "Mosaic-Z4",
            "value": 32.6820902938459,
            "unit": "iter/sec",
            "range": "stddev: 0.0009959270538014743",
            "extra": "mean: 30.597798090910413 msec\nrounds: 33"
          },
          {
            "name": "Mosaic-Z5",
            "value": 29.545245218254156,
            "unit": "iter/sec",
            "range": "stddev: 0.0022771185660422004",
            "extra": "mean: 33.84639364516638 msec\nrounds: 31"
          },
          {
            "name": "Mosaic-Z6",
            "value": 28.385107660303714,
            "unit": "iter/sec",
            "range": "stddev: 0.009819957528943643",
            "extra": "mean: 35.22974131250134 msec\nrounds: 32"
          },
          {
            "name": "Search-Z0",
            "value": 37.61806692848154,
            "unit": "iter/sec",
            "range": "stddev: 0.000990831795985509",
            "extra": "mean: 26.582971472222994 msec\nrounds: 36"
          },
          {
            "name": "Search-Z1",
            "value": 67.52949535303993,
            "unit": "iter/sec",
            "range": "stddev: 0.0046543185297184654",
            "extra": "mean: 14.808344039475836 msec\nrounds: 76"
          },
          {
            "name": "Search-Z2",
            "value": 73.23003633780607,
            "unit": "iter/sec",
            "range": "stddev: 0.005157861262534577",
            "extra": "mean: 13.655598849999961 msec\nrounds: 80"
          },
          {
            "name": "Search-Z3",
            "value": 85.24254762901218,
            "unit": "iter/sec",
            "range": "stddev: 0.0008634650846187965",
            "extra": "mean: 11.73123079746682 msec\nrounds: 79"
          },
          {
            "name": "Search-Z4",
            "value": 86.7746863052416,
            "unit": "iter/sec",
            "range": "stddev: 0.004607043827555829",
            "extra": "mean: 11.524098127907555 msec\nrounds: 86"
          },
          {
            "name": "Search-Z5",
            "value": 94.66090375818005,
            "unit": "iter/sec",
            "range": "stddev: 0.0006446257038989209",
            "extra": "mean: 10.564023374999584 msec\nrounds: 96"
          },
          {
            "name": "Search-Z6",
            "value": 94.06937811563834,
            "unit": "iter/sec",
            "range": "stddev: 0.0008855152833869794",
            "extra": "mean: 10.630451907215887 msec\nrounds: 97"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "7d130e75091724dc5aca91b5745ee131942c9525",
          "message": "chore: update lockfile",
          "timestamp": "2026-09-15T15:31:21+02:00",
          "tree_id": "45e19044cddabf64fb55770d0c7c09b6bada710b",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/7d130e75091724dc5aca91b5745ee131942c9525"
        },
        "date": 1789479187797,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 4.378021541366843,
            "unit": "iter/sec",
            "range": "stddev: 0.021977006211725787",
            "extra": "mean: 228.41367739999612 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 10.638812708820852,
            "unit": "iter/sec",
            "range": "stddev: 0.0015142506097388614",
            "extra": "mean: 93.99545112500007 msec\nrounds: 8"
          },
          {
            "name": "Mosaic-Z2",
            "value": 14.902359248563046,
            "unit": "iter/sec",
            "range": "stddev: 0.001591869398891906",
            "extra": "mean: 67.10346887499874 msec\nrounds: 16"
          },
          {
            "name": "Mosaic-Z3",
            "value": 23.485037465139243,
            "unit": "iter/sec",
            "range": "stddev: 0.0007319754528927986",
            "extra": "mean: 42.58030252173885 msec\nrounds: 23"
          },
          {
            "name": "Mosaic-Z4",
            "value": 31.50713161059787,
            "unit": "iter/sec",
            "range": "stddev: 0.007227250987205301",
            "extra": "mean: 31.738846060605397 msec\nrounds: 33"
          },
          {
            "name": "Mosaic-Z5",
            "value": 29.551975089095805,
            "unit": "iter/sec",
            "range": "stddev: 0.0004307923851285169",
            "extra": "mean: 33.838685806451686 msec\nrounds: 31"
          },
          {
            "name": "Mosaic-Z6",
            "value": 30.045089598394732,
            "unit": "iter/sec",
            "range": "stddev: 0.0005387765593542545",
            "extra": "mean: 33.283308965516575 msec\nrounds: 29"
          },
          {
            "name": "Search-Z0",
            "value": 35.32565174812116,
            "unit": "iter/sec",
            "range": "stddev: 0.010772747948468558",
            "extra": "mean: 28.308041055553527 msec\nrounds: 36"
          },
          {
            "name": "Search-Z1",
            "value": 65.78785868365235,
            "unit": "iter/sec",
            "range": "stddev: 0.0025217173042775265",
            "extra": "mean: 15.200373138888779 msec\nrounds: 72"
          },
          {
            "name": "Search-Z2",
            "value": 75.30677485539447,
            "unit": "iter/sec",
            "range": "stddev: 0.004742625159797101",
            "extra": "mean: 13.279017749999511 msec\nrounds: 80"
          },
          {
            "name": "Search-Z3",
            "value": 89.44645672980504,
            "unit": "iter/sec",
            "range": "stddev: 0.0006121913824128342",
            "extra": "mean: 11.179872703294947 msec\nrounds: 91"
          },
          {
            "name": "Search-Z4",
            "value": 94.67824346241594,
            "unit": "iter/sec",
            "range": "stddev: 0.000708670646884606",
            "extra": "mean: 10.562088642856647 msec\nrounds: 98"
          },
          {
            "name": "Search-Z5",
            "value": 92.26591352507468,
            "unit": "iter/sec",
            "range": "stddev: 0.0008909691411668673",
            "extra": "mean: 10.838238757894429 msec\nrounds: 95"
          },
          {
            "name": "Search-Z6",
            "value": 88.0147981373858,
            "unit": "iter/sec",
            "range": "stddev: 0.005566031376033614",
            "extra": "mean: 11.361725768422035 msec\nrounds: 95"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5ea62daad45002d67f09956067745d23b4a1aa5e",
          "message": "Merge pull request #111 from developmentseed/release-please--branches--main--components--titiler.stacapi\n\nchore: release 2.1.2",
          "timestamp": "2026-09-15T16:19:03+02:00",
          "tree_id": "b3ed28cccbfc08f5eebdc566e3ea1af555b9de0e",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/5ea62daad45002d67f09956067745d23b4a1aa5e"
        },
        "date": 1789482050161,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 6.539260159693152,
            "unit": "iter/sec",
            "range": "stddev: 0.014109369338713854",
            "extra": "mean: 152.9224981999988 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 15.91441217250839,
            "unit": "iter/sec",
            "range": "stddev: 0.0023511819108237523",
            "extra": "mean: 62.83612546666764 msec\nrounds: 15"
          },
          {
            "name": "Mosaic-Z2",
            "value": 20.969194912468605,
            "unit": "iter/sec",
            "range": "stddev: 0.005818635120275217",
            "extra": "mean: 47.68900304347806 msec\nrounds: 23"
          },
          {
            "name": "Mosaic-Z3",
            "value": 34.02654426184371,
            "unit": "iter/sec",
            "range": "stddev: 0.0025339632729540844",
            "extra": "mean: 29.388820454546373 msec\nrounds: 33"
          },
          {
            "name": "Mosaic-Z4",
            "value": 48.743517007788725,
            "unit": "iter/sec",
            "range": "stddev: 0.0014458933350173354",
            "extra": "mean: 20.515548761904274 msec\nrounds: 42"
          },
          {
            "name": "Mosaic-Z5",
            "value": 42.790022241128334,
            "unit": "iter/sec",
            "range": "stddev: 0.0055755104918630985",
            "extra": "mean: 23.369934102040112 msec\nrounds: 49"
          },
          {
            "name": "Mosaic-Z6",
            "value": 43.885580930747096,
            "unit": "iter/sec",
            "range": "stddev: 0.002205615378573066",
            "extra": "mean: 22.78652757446764 msec\nrounds: 47"
          },
          {
            "name": "Search-Z0",
            "value": 62.5383428805058,
            "unit": "iter/sec",
            "range": "stddev: 0.002682789763150529",
            "extra": "mean: 15.990190240741349 msec\nrounds: 54"
          },
          {
            "name": "Search-Z1",
            "value": 113.01101461855583,
            "unit": "iter/sec",
            "range": "stddev: 0.003005118499740969",
            "extra": "mean: 8.848694999998743 msec\nrounds: 116"
          },
          {
            "name": "Search-Z2",
            "value": 119.0053536028957,
            "unit": "iter/sec",
            "range": "stddev: 0.0028799231443858236",
            "extra": "mean: 8.402983308943066 msec\nrounds: 123"
          },
          {
            "name": "Search-Z3",
            "value": 131.27840907894438,
            "unit": "iter/sec",
            "range": "stddev: 0.0017247767359952369",
            "extra": "mean: 7.61739883211602 msec\nrounds: 137"
          },
          {
            "name": "Search-Z4",
            "value": 133.66887575323622,
            "unit": "iter/sec",
            "range": "stddev: 0.002917991507651455",
            "extra": "mean: 7.4811731180120224 msec\nrounds: 161"
          },
          {
            "name": "Search-Z5",
            "value": 136.72950221871483,
            "unit": "iter/sec",
            "range": "stddev: 0.0018814463975996567",
            "extra": "mean: 7.313710528985786 msec\nrounds: 138"
          },
          {
            "name": "Search-Z6",
            "value": 139.40902560385646,
            "unit": "iter/sec",
            "range": "stddev: 0.0017310997667798133",
            "extra": "mean: 7.1731367152768994 msec\nrounds: 144"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "413c93db2b3ce3b71ba0976a1c7de257764d1e2e",
          "message": "Merge pull request #117 from developmentseed/dependabot/github_actions/minor-and-patch-35a9fef4ce\n\nchore(deps): bump the minor-and-patch group across 1 directory with 6 updates",
          "timestamp": "2026-09-29T23:16:08+02:00",
          "tree_id": "3f2526b0326e6c75b4bf64f96606b4ffc6c5d32f",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/413c93db2b3ce3b71ba0976a1c7de257764d1e2e"
        },
        "date": 1790716658024,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 4.343649037633387,
            "unit": "iter/sec",
            "range": "stddev: 0.023019817832446325",
            "extra": "mean: 230.22117840000362 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 10.594772079257947,
            "unit": "iter/sec",
            "range": "stddev: 0.002338692133477904",
            "extra": "mean: 94.38617390908891 msec\nrounds: 11"
          },
          {
            "name": "Mosaic-Z2",
            "value": 13.963259120447596,
            "unit": "iter/sec",
            "range": "stddev: 0.010220835870443961",
            "extra": "mean: 71.61651813333567 msec\nrounds: 15"
          },
          {
            "name": "Mosaic-Z3",
            "value": 23.70505482311792,
            "unit": "iter/sec",
            "range": "stddev: 0.0012597695174096338",
            "extra": "mean: 42.18509543478332 msec\nrounds: 23"
          },
          {
            "name": "Mosaic-Z4",
            "value": 30.67595712506869,
            "unit": "iter/sec",
            "range": "stddev: 0.006834869083576486",
            "extra": "mean: 32.59881984848617 msec\nrounds: 33"
          },
          {
            "name": "Mosaic-Z5",
            "value": 30.066927331406905,
            "unit": "iter/sec",
            "range": "stddev: 0.00046858456938003734",
            "extra": "mean: 33.25913516129177 msec\nrounds: 31"
          },
          {
            "name": "Mosaic-Z6",
            "value": 29.83242022870822,
            "unit": "iter/sec",
            "range": "stddev: 0.0005818709539310358",
            "extra": "mean: 33.52057903225981 msec\nrounds: 31"
          },
          {
            "name": "Search-Z0",
            "value": 36.597359655199554,
            "unit": "iter/sec",
            "range": "stddev: 0.0019673225199204622",
            "extra": "mean: 27.32437556756708 msec\nrounds: 37"
          },
          {
            "name": "Search-Z1",
            "value": 66.24390150629532,
            "unit": "iter/sec",
            "range": "stddev: 0.000930774361100488",
            "extra": "mean: 15.095729225806057 msec\nrounds: 62"
          },
          {
            "name": "Search-Z2",
            "value": 74.42144997357879,
            "unit": "iter/sec",
            "range": "stddev: 0.0007481475715772137",
            "extra": "mean: 13.43698624999945 msec\nrounds: 72"
          },
          {
            "name": "Search-Z3",
            "value": 85.73945605554574,
            "unit": "iter/sec",
            "range": "stddev: 0.004549236143622499",
            "extra": "mean: 11.663241709303085 msec\nrounds: 86"
          },
          {
            "name": "Search-Z4",
            "value": 98.45151167253522,
            "unit": "iter/sec",
            "range": "stddev: 0.0005226885588333512",
            "extra": "mean: 10.157284362744504 msec\nrounds: 102"
          },
          {
            "name": "Search-Z5",
            "value": 97.29404315929887,
            "unit": "iter/sec",
            "range": "stddev: 0.00063193707867527",
            "extra": "mean: 10.27812153270994 msec\nrounds: 107"
          },
          {
            "name": "Search-Z6",
            "value": 89.8880180892939,
            "unit": "iter/sec",
            "range": "stddev: 0.0013319565782647143",
            "extra": "mean: 11.124953261363595 msec\nrounds: 88"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b3661955bd3c35d8f642886d6efff995a81b67e2",
          "message": "Merge pull request #119 from developmentseed/dependabot/uv/all-436000f8fd\n\nchore(deps): bump the all group across 1 directory with 2 updates",
          "timestamp": "2026-10-09T09:29:58-06:00",
          "tree_id": "16a95fb4985b4f65c169eadcb9aa190d1a945903",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/b3661955bd3c35d8f642886d6efff995a81b67e2"
        },
        "date": 1791559903220,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 6.373496574216913,
            "unit": "iter/sec",
            "range": "stddev: 0.014260809205007573",
            "extra": "mean: 156.89974699999993 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 13.958236353834044,
            "unit": "iter/sec",
            "range": "stddev: 0.009795612925757025",
            "extra": "mean: 71.6422887999973 msec\nrounds: 15"
          },
          {
            "name": "Mosaic-Z2",
            "value": 17.94945878578262,
            "unit": "iter/sec",
            "range": "stddev: 0.009233419232200129",
            "extra": "mean: 55.711986190473795 msec\nrounds: 21"
          },
          {
            "name": "Mosaic-Z3",
            "value": 31.843122645996775,
            "unit": "iter/sec",
            "range": "stddev: 0.006549639635665648",
            "extra": "mean: 31.403955294118028 msec\nrounds: 34"
          },
          {
            "name": "Mosaic-Z4",
            "value": 45.02522013941494,
            "unit": "iter/sec",
            "range": "stddev: 0.004847701112558844",
            "extra": "mean: 22.20977480851011 msec\nrounds: 47"
          },
          {
            "name": "Mosaic-Z5",
            "value": 41.83122018947476,
            "unit": "iter/sec",
            "range": "stddev: 0.004079171560866521",
            "extra": "mean: 23.905590022726905 msec\nrounds: 44"
          },
          {
            "name": "Mosaic-Z6",
            "value": 42.149149573405424,
            "unit": "iter/sec",
            "range": "stddev: 0.0011779097974988749",
            "extra": "mean: 23.725271093748557 msec\nrounds: 32"
          },
          {
            "name": "Search-Z0",
            "value": 54.085274911177734,
            "unit": "iter/sec",
            "range": "stddev: 0.002114889365288504",
            "extra": "mean: 18.489320829787097 msec\nrounds: 47"
          },
          {
            "name": "Search-Z1",
            "value": 96.98632686859203,
            "unit": "iter/sec",
            "range": "stddev: 0.0006930413384119968",
            "extra": "mean: 10.310731752475917 msec\nrounds: 101"
          },
          {
            "name": "Search-Z2",
            "value": 103.74263133795714,
            "unit": "iter/sec",
            "range": "stddev: 0.0006995793526840034",
            "extra": "mean: 9.639238826923044 msec\nrounds: 104"
          },
          {
            "name": "Search-Z3",
            "value": 124.20720412674471,
            "unit": "iter/sec",
            "range": "stddev: 0.0004415706384076627",
            "extra": "mean: 8.051062794872754 msec\nrounds: 117"
          },
          {
            "name": "Search-Z4",
            "value": 124.60529025888103,
            "unit": "iter/sec",
            "range": "stddev: 0.00043064486038950134",
            "extra": "mean: 8.025341443548596 msec\nrounds: 124"
          },
          {
            "name": "Search-Z5",
            "value": 120.11353271935265,
            "unit": "iter/sec",
            "range": "stddev: 0.000723975957636081",
            "extra": "mean: 8.325456568965608 msec\nrounds: 116"
          },
          {
            "name": "Search-Z6",
            "value": 119.90363092971458,
            "unit": "iter/sec",
            "range": "stddev: 0.0008740250915834263",
            "extra": "mean: 8.340031008620437 msec\nrounds: 116"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5383d5b33c12442f549bc150cec67b617afe7383",
          "message": "Merge pull request #135 from jverrydt/feat/collection-cache\n\nfeat: support individual stac collection caching",
          "timestamp": "2026-11-13T11:28:24+01:00",
          "tree_id": "f57ada576ac3ed5479632ab8b306b252728950cf",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/5383d5b33c12442f549bc150cec67b617afe7383"
        },
        "date": 1794565788473,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 6.467757862274817,
            "unit": "iter/sec",
            "range": "stddev: 0.012196668652516255",
            "extra": "mean: 154.61308560000475 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 14.983649497045052,
            "unit": "iter/sec",
            "range": "stddev: 0.007416676143390726",
            "extra": "mean: 66.73941486666592 msec\nrounds: 15"
          },
          {
            "name": "Mosaic-Z2",
            "value": 21.198762137653468,
            "unit": "iter/sec",
            "range": "stddev: 0.0011976608815915534",
            "extra": "mean: 47.172565714287124 msec\nrounds: 21"
          },
          {
            "name": "Mosaic-Z3",
            "value": 32.054362616426374,
            "unit": "iter/sec",
            "range": "stddev: 0.007749672151025935",
            "extra": "mean: 31.197001542858516 msec\nrounds: 35"
          },
          {
            "name": "Mosaic-Z4",
            "value": 48.60095645234278,
            "unit": "iter/sec",
            "range": "stddev: 0.0005890846170548084",
            "extra": "mean: 20.575726755101662 msec\nrounds: 49"
          },
          {
            "name": "Mosaic-Z5",
            "value": 44.43536054014889,
            "unit": "iter/sec",
            "range": "stddev: 0.0005075711245567064",
            "extra": "mean: 22.504599666665587 msec\nrounds: 45"
          },
          {
            "name": "Mosaic-Z6",
            "value": 45.76006316336953,
            "unit": "iter/sec",
            "range": "stddev: 0.00041825604682024537",
            "extra": "mean: 21.853116688888008 msec\nrounds: 45"
          },
          {
            "name": "Search-Z0",
            "value": 57.964518566370884,
            "unit": "iter/sec",
            "range": "stddev: 0.004056325556735343",
            "extra": "mean: 17.251933160714067 msec\nrounds: 56"
          },
          {
            "name": "Search-Z1",
            "value": 106.5546753006089,
            "unit": "iter/sec",
            "range": "stddev: 0.0037300280065075894",
            "extra": "mean: 9.38485333636304 msec\nrounds: 110"
          },
          {
            "name": "Search-Z2",
            "value": 122.9124311981759,
            "unit": "iter/sec",
            "range": "stddev: 0.00020916564062514704",
            "extra": "mean: 8.135873566666874 msec\nrounds: 120"
          },
          {
            "name": "Search-Z3",
            "value": 130.64376441346872,
            "unit": "iter/sec",
            "range": "stddev: 0.0023351725439250794",
            "extra": "mean: 7.6544028296302296 msec\nrounds: 135"
          },
          {
            "name": "Search-Z4",
            "value": 143.2423327302041,
            "unit": "iter/sec",
            "range": "stddev: 0.0002764069766130533",
            "extra": "mean: 6.981176450703946 msec\nrounds: 142"
          },
          {
            "name": "Search-Z5",
            "value": 141.6089161409957,
            "unit": "iter/sec",
            "range": "stddev: 0.00031357903619504243",
            "extra": "mean: 7.061702237762561 msec\nrounds: 143"
          },
          {
            "name": "Search-Z6",
            "value": 141.15238736163684,
            "unit": "iter/sec",
            "range": "stddev: 0.0004106423247277422",
            "extra": "mean: 7.084541881944715 msec\nrounds: 144"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ae19af94626cf525d1b2c55491c144ccd0c69600",
          "message": "Merge pull request #134 from developmentseed/dependabot/uv/all-4f29cf6ad9\n\nchore(deps): bump the all group across 1 directory with 12 updates",
          "timestamp": "2026-11-13T11:28:37+01:00",
          "tree_id": "66ca304d266fb0c40fe26d364c1e663663b066dd",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/ae19af94626cf525d1b2c55491c144ccd0c69600"
        },
        "date": 1794565802469,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 4.3727930508006425,
            "unit": "iter/sec",
            "range": "stddev: 0.02312477996196362",
            "extra": "mean: 228.68678860000102 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 10.70452628992677,
            "unit": "iter/sec",
            "range": "stddev: 0.0015672567188640138",
            "extra": "mean: 93.41842627272777 msec\nrounds: 11"
          },
          {
            "name": "Mosaic-Z2",
            "value": 14.354584451244643,
            "unit": "iter/sec",
            "range": "stddev: 0.0024904487006464538",
            "extra": "mean: 69.66415526666765 msec\nrounds: 15"
          },
          {
            "name": "Mosaic-Z3",
            "value": 23.340645121076033,
            "unit": "iter/sec",
            "range": "stddev: 0.0012857173383544933",
            "extra": "mean: 42.843717250001134 msec\nrounds: 24"
          },
          {
            "name": "Mosaic-Z4",
            "value": 31.95639691752566,
            "unit": "iter/sec",
            "range": "stddev: 0.0011819629641637392",
            "extra": "mean: 31.29263923529426 msec\nrounds: 34"
          },
          {
            "name": "Mosaic-Z5",
            "value": 27.488119781233706,
            "unit": "iter/sec",
            "range": "stddev: 0.008518858255460737",
            "extra": "mean: 36.37935253333353 msec\nrounds: 30"
          },
          {
            "name": "Mosaic-Z6",
            "value": 29.30864842736697,
            "unit": "iter/sec",
            "range": "stddev: 0.006502759448677629",
            "extra": "mean: 34.11962180645114 msec\nrounds: 31"
          },
          {
            "name": "Search-Z0",
            "value": 34.963238200853795,
            "unit": "iter/sec",
            "range": "stddev: 0.007648214182240611",
            "extra": "mean: 28.601469756756693 msec\nrounds: 37"
          },
          {
            "name": "Search-Z1",
            "value": 65.94763552809472,
            "unit": "iter/sec",
            "range": "stddev: 0.00039850203508435953",
            "extra": "mean: 15.163545925372631 msec\nrounds: 67"
          },
          {
            "name": "Search-Z2",
            "value": 72.34885656396098,
            "unit": "iter/sec",
            "range": "stddev: 0.0003399994485984523",
            "extra": "mean: 13.821918513887452 msec\nrounds: 72"
          },
          {
            "name": "Search-Z3",
            "value": 77.294518552394,
            "unit": "iter/sec",
            "range": "stddev: 0.000605004810453584",
            "extra": "mean: 12.937528025640669 msec\nrounds: 78"
          },
          {
            "name": "Search-Z4",
            "value": 81.8647948064339,
            "unit": "iter/sec",
            "range": "stddev: 0.00037614485250705027",
            "extra": "mean: 12.215263012195422 msec\nrounds: 82"
          },
          {
            "name": "Search-Z5",
            "value": 83.44804797408538,
            "unit": "iter/sec",
            "range": "stddev: 0.0005915093120466661",
            "extra": "mean: 11.983503799999587 msec\nrounds: 85"
          },
          {
            "name": "Search-Z6",
            "value": 79.88133236658005,
            "unit": "iter/sec",
            "range": "stddev: 0.0009523655469572441",
            "extra": "mean: 12.518569362500642 msec\nrounds: 80"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d40798c84c6e45505eb7af099dcd948d68cb4715",
          "message": "Merge pull request #130 from developmentseed/dependabot/github_actions/minor-and-patch-802f042896\n\nchore(deps): bump the minor-and-patch group across 1 directory with 6 updates",
          "timestamp": "2026-11-13T11:29:08+01:00",
          "tree_id": "fb7213df21de1443965e387d48ef595409ccf2fc",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/d40798c84c6e45505eb7af099dcd948d68cb4715"
        },
        "date": 1794565848847,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 5.9889374407787885,
            "unit": "iter/sec",
            "range": "stddev: 0.018013252603312418",
            "extra": "mean: 166.97452760000147 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 14.672517838541625,
            "unit": "iter/sec",
            "range": "stddev: 0.0011639588424067684",
            "extra": "mean: 68.1546283333328 msec\nrounds: 15"
          },
          {
            "name": "Mosaic-Z2",
            "value": 19.611618201726543,
            "unit": "iter/sec",
            "range": "stddev: 0.006702361753731355",
            "extra": "mean: 50.990182947369604 msec\nrounds: 19"
          },
          {
            "name": "Mosaic-Z3",
            "value": 31.974302458523056,
            "unit": "iter/sec",
            "range": "stddev: 0.005252086906088698",
            "extra": "mean: 31.275115424244085 msec\nrounds: 33"
          },
          {
            "name": "Mosaic-Z4",
            "value": 44.630060242245406,
            "unit": "iter/sec",
            "range": "stddev: 0.004453708935726286",
            "extra": "mean: 22.40642281395425 msec\nrounds: 43"
          },
          {
            "name": "Mosaic-Z5",
            "value": 43.32930081317558,
            "unit": "iter/sec",
            "range": "stddev: 0.0005127659231049026",
            "extra": "mean: 23.079070772725693 msec\nrounds: 44"
          },
          {
            "name": "Mosaic-Z6",
            "value": 42.41175027102929,
            "unit": "iter/sec",
            "range": "stddev: 0.0007889427795940968",
            "extra": "mean: 23.578371409092306 msec\nrounds: 44"
          },
          {
            "name": "Search-Z0",
            "value": 57.6267144043067,
            "unit": "iter/sec",
            "range": "stddev: 0.0009417394460954884",
            "extra": "mean: 17.35306290384769 msec\nrounds: 52"
          },
          {
            "name": "Search-Z1",
            "value": 107.54705472211694,
            "unit": "iter/sec",
            "range": "stddev: 0.00036783235760068275",
            "extra": "mean: 9.298255564355786 msec\nrounds: 101"
          },
          {
            "name": "Search-Z2",
            "value": 112.30218684651994,
            "unit": "iter/sec",
            "range": "stddev: 0.0026287019053634307",
            "extra": "mean: 8.904546100840141 msec\nrounds: 119"
          },
          {
            "name": "Search-Z3",
            "value": 128.79278077468575,
            "unit": "iter/sec",
            "range": "stddev: 0.0003438915371018653",
            "extra": "mean: 7.764410349594302 msec\nrounds: 123"
          },
          {
            "name": "Search-Z4",
            "value": 133.35766189400115,
            "unit": "iter/sec",
            "range": "stddev: 0.002440647122541739",
            "extra": "mean: 7.498631768115778 msec\nrounds: 138"
          },
          {
            "name": "Search-Z5",
            "value": 130.9462642278962,
            "unit": "iter/sec",
            "range": "stddev: 0.002449421688314277",
            "extra": "mean: 7.636720344000196 msec\nrounds: 125"
          },
          {
            "name": "Search-Z6",
            "value": 133.39343282909667,
            "unit": "iter/sec",
            "range": "stddev: 0.0003544185581723423",
            "extra": "mean: 7.496620926467928 msec\nrounds: 136"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "89d59b6ba6f7b718dc6843d28ed0cde9f7b99ab4",
          "message": "Merge pull request #137 from developmentseed/dependabot/github_actions/minor-and-patch-bd97832253\n\nchore(deps): bump the minor-and-patch group with 3 updates",
          "timestamp": "2026-11-17T07:34:53+01:00",
          "tree_id": "473af7c21e330be1b54fff1e9e2560e7c0c2bc18",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/89d59b6ba6f7b718dc6843d28ed0cde9f7b99ab4"
        },
        "date": 1794897380514,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 6.130629569076153,
            "unit": "iter/sec",
            "range": "stddev: 0.016558525583095143",
            "extra": "mean: 163.1153846000018 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 15.392886915208475,
            "unit": "iter/sec",
            "range": "stddev: 0.0069278780282307165",
            "extra": "mean: 64.96507156250075 msec\nrounds: 16"
          },
          {
            "name": "Mosaic-Z2",
            "value": 20.606094411296546,
            "unit": "iter/sec",
            "range": "stddev: 0.0017446378744374875",
            "extra": "mean: 48.52933214999666 msec\nrounds: 20"
          },
          {
            "name": "Mosaic-Z3",
            "value": 35.22577839371214,
            "unit": "iter/sec",
            "range": "stddev: 0.004878938915588534",
            "extra": "mean: 28.388301000000087 msec\nrounds: 34"
          },
          {
            "name": "Mosaic-Z4",
            "value": 46.815251855680124,
            "unit": "iter/sec",
            "range": "stddev: 0.006490059001591664",
            "extra": "mean: 21.36056008163223 msec\nrounds: 49"
          },
          {
            "name": "Mosaic-Z5",
            "value": 48.4729450336729,
            "unit": "iter/sec",
            "range": "stddev: 0.0002677655724769484",
            "extra": "mean: 20.630064860002335 msec\nrounds: 50"
          },
          {
            "name": "Mosaic-Z6",
            "value": 47.61189500759395,
            "unit": "iter/sec",
            "range": "stddev: 0.0005758466106407242",
            "extra": "mean: 21.00315477551362 msec\nrounds: 49"
          },
          {
            "name": "Search-Z0",
            "value": 60.43724481989037,
            "unit": "iter/sec",
            "range": "stddev: 0.003817764178100245",
            "extra": "mean: 16.546088475411313 msec\nrounds: 61"
          },
          {
            "name": "Search-Z1",
            "value": 112.64147424201927,
            "unit": "iter/sec",
            "range": "stddev: 0.00039783045958234137",
            "extra": "mean: 8.87772471666537 msec\nrounds: 120"
          },
          {
            "name": "Search-Z2",
            "value": 121.51116279691104,
            "unit": "iter/sec",
            "range": "stddev: 0.000425342238754786",
            "extra": "mean: 8.22969657258042 msec\nrounds: 124"
          },
          {
            "name": "Search-Z3",
            "value": 135.41646013998943,
            "unit": "iter/sec",
            "range": "stddev: 0.00031237121270207154",
            "extra": "mean: 7.384626647057753 msec\nrounds: 136"
          },
          {
            "name": "Search-Z4",
            "value": 143.51643532447804,
            "unit": "iter/sec",
            "range": "stddev: 0.0002663715792101896",
            "extra": "mean: 6.967843074830335 msec\nrounds: 147"
          },
          {
            "name": "Search-Z5",
            "value": 143.19141923568793,
            "unit": "iter/sec",
            "range": "stddev: 0.00030216241212165855",
            "extra": "mean: 6.983658695036998 msec\nrounds: 141"
          },
          {
            "name": "Search-Z6",
            "value": 143.04863707375281,
            "unit": "iter/sec",
            "range": "stddev: 0.00031472798199049965",
            "extra": "mean: 6.990629344370623 msec\nrounds: 151"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "52b55d99f3fc7be87443d04876b90ddaf6050108",
          "message": "chore: openup titiler requirements",
          "timestamp": "2026-11-17T08:44:54+01:00",
          "tree_id": "be71e454df16fb857528f84f649a70b3ce343069",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/52b55d99f3fc7be87443d04876b90ddaf6050108"
        },
        "date": 1794901596783,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 6.3557613142040195,
            "unit": "iter/sec",
            "range": "stddev: 0.012449972254065285",
            "extra": "mean: 157.33756360000086 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 14.513524764584202,
            "unit": "iter/sec",
            "range": "stddev: 0.0009945104634897595",
            "extra": "mean: 68.90125012500015 msec\nrounds: 8"
          },
          {
            "name": "Mosaic-Z2",
            "value": 19.562498216203576,
            "unit": "iter/sec",
            "range": "stddev: 0.001211168190040935",
            "extra": "mean: 51.118215523807805 msec\nrounds: 21"
          },
          {
            "name": "Mosaic-Z3",
            "value": 29.944477587184657,
            "unit": "iter/sec",
            "range": "stddev: 0.0005333970332640464",
            "extra": "mean: 33.395139290323435 msec\nrounds: 31"
          },
          {
            "name": "Mosaic-Z4",
            "value": 40.472905051985336,
            "unit": "iter/sec",
            "range": "stddev: 0.0010887668061585621",
            "extra": "mean: 24.707887875000623 msec\nrounds: 40"
          },
          {
            "name": "Mosaic-Z5",
            "value": 35.02102602429121,
            "unit": "iter/sec",
            "range": "stddev: 0.006044431632603725",
            "extra": "mean: 28.554274774998945 msec\nrounds: 40"
          },
          {
            "name": "Mosaic-Z6",
            "value": 38.11754318226329,
            "unit": "iter/sec",
            "range": "stddev: 0.00044523544410382635",
            "extra": "mean: 26.234639394737176 msec\nrounds: 38"
          },
          {
            "name": "Search-Z0",
            "value": 51.52988743832175,
            "unit": "iter/sec",
            "range": "stddev: 0.0006892980193184397",
            "extra": "mean: 19.40621355319166 msec\nrounds: 47"
          },
          {
            "name": "Search-Z1",
            "value": 86.25397160506029,
            "unit": "iter/sec",
            "range": "stddev: 0.00044720106427305936",
            "extra": "mean: 11.593669037975438 msec\nrounds: 79"
          },
          {
            "name": "Search-Z2",
            "value": 92.7332086467999,
            "unit": "iter/sec",
            "range": "stddev: 0.000882922842087869",
            "extra": "mean: 10.783623413795343 msec\nrounds: 87"
          },
          {
            "name": "Search-Z3",
            "value": 101.3632075019973,
            "unit": "iter/sec",
            "range": "stddev: 0.000695348796204136",
            "extra": "mean: 9.865512592232202 msec\nrounds: 103"
          },
          {
            "name": "Search-Z4",
            "value": 107.33704632101926,
            "unit": "iter/sec",
            "range": "stddev: 0.0023326033415279066",
            "extra": "mean: 9.316447901959597 msec\nrounds: 102"
          },
          {
            "name": "Search-Z5",
            "value": 102.08303360227063,
            "unit": "iter/sec",
            "range": "stddev: 0.0005313888694211775",
            "extra": "mean: 9.795947129629159 msec\nrounds: 108"
          },
          {
            "name": "Search-Z6",
            "value": 101.0511602740599,
            "unit": "iter/sec",
            "range": "stddev: 0.0010345761940356811",
            "extra": "mean: 9.895977416666069 msec\nrounds: 108"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7f7011a6d9b918bf2c921f35ca54db908adbb199",
          "message": "Merge pull request #136 from developmentseed/release-please--branches--main--components--titiler.stacapi\n\nchore: release 2.2.0",
          "timestamp": "2026-11-17T09:37:27+01:00",
          "tree_id": "6468003d7ec89deb6160ea353bf5d63c7e8b3bb8",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/7f7011a6d9b918bf2c921f35ca54db908adbb199"
        },
        "date": 1794904739793,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 4.678892484214441,
            "unit": "iter/sec",
            "range": "stddev: 0.019031791272117654",
            "extra": "mean: 213.72579159999532 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 10.479213030535197,
            "unit": "iter/sec",
            "range": "stddev: 0.011935439951928228",
            "extra": "mean: 95.4270131818217 msec\nrounds: 11"
          },
          {
            "name": "Mosaic-Z2",
            "value": 15.091163516435648,
            "unit": "iter/sec",
            "range": "stddev: 0.0016736273324073564",
            "extra": "mean: 66.26394306250205 msec\nrounds: 16"
          },
          {
            "name": "Mosaic-Z3",
            "value": 24.57871224499364,
            "unit": "iter/sec",
            "range": "stddev: 0.0014789517448385798",
            "extra": "mean: 40.685614039998654 msec\nrounds: 25"
          },
          {
            "name": "Mosaic-Z4",
            "value": 35.1008071902388,
            "unit": "iter/sec",
            "range": "stddev: 0.00045242057568963445",
            "extra": "mean: 28.489373323531158 msec\nrounds: 34"
          },
          {
            "name": "Mosaic-Z5",
            "value": 31.95311796428535,
            "unit": "iter/sec",
            "range": "stddev: 0.0005208509846525524",
            "extra": "mean: 31.29585041177266 msec\nrounds: 34"
          },
          {
            "name": "Mosaic-Z6",
            "value": 31.650210740625017,
            "unit": "iter/sec",
            "range": "stddev: 0.0006906480900597959",
            "extra": "mean: 31.59536624242561 msec\nrounds: 33"
          },
          {
            "name": "Search-Z0",
            "value": 38.70718455837654,
            "unit": "iter/sec",
            "range": "stddev: 0.007052524231842315",
            "extra": "mean: 25.834997078949062 msec\nrounds: 38"
          },
          {
            "name": "Search-Z1",
            "value": 72.47025575161237,
            "unit": "iter/sec",
            "range": "stddev: 0.004754976125304356",
            "extra": "mean: 13.798764605267055 msec\nrounds: 76"
          },
          {
            "name": "Search-Z2",
            "value": 84.27143353874149,
            "unit": "iter/sec",
            "range": "stddev: 0.0005826166920463882",
            "extra": "mean: 11.866417337498802 msec\nrounds: 80"
          },
          {
            "name": "Search-Z3",
            "value": 91.12914922717577,
            "unit": "iter/sec",
            "range": "stddev: 0.004113506932722415",
            "extra": "mean: 10.973437242425044 msec\nrounds: 99"
          },
          {
            "name": "Search-Z4",
            "value": 101.39839626774885,
            "unit": "iter/sec",
            "range": "stddev: 0.000556446052073326",
            "extra": "mean: 9.862088916667252 msec\nrounds: 108"
          },
          {
            "name": "Search-Z5",
            "value": 102.09004757359855,
            "unit": "iter/sec",
            "range": "stddev: 0.0004617591984905817",
            "extra": "mean: 9.795274111113347 msec\nrounds: 99"
          },
          {
            "name": "Search-Z6",
            "value": 100.9456779612116,
            "unit": "iter/sec",
            "range": "stddev: 0.0009194727246752273",
            "extra": "mean: 9.906318132652002 msec\nrounds: 98"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b5f3d3b16660a65189b2e05faa9aae8a508abc26",
          "message": "Merge pull request #140 from developmentseed/dependabot/uv/all-b2d1159a75\n\nchore(deps): bump the all group with 2 updates",
          "timestamp": "2026-11-20T09:03:40+01:00",
          "tree_id": "8d90899823cbd01de2db3aef3c354a0d68ab0b5f",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/b5f3d3b16660a65189b2e05faa9aae8a508abc26"
        },
        "date": 1795161918603,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 5.808373019700301,
            "unit": "iter/sec",
            "range": "stddev: 0.01736739862927519",
            "extra": "mean: 172.16525119999915 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 14.195646688153968,
            "unit": "iter/sec",
            "range": "stddev: 0.0015861615495296171",
            "extra": "mean: 70.44413135714933 msec\nrounds: 14"
          },
          {
            "name": "Mosaic-Z2",
            "value": 18.82827952530817,
            "unit": "iter/sec",
            "range": "stddev: 0.0013545800842349085",
            "extra": "mean: 53.11159729999986 msec\nrounds: 20"
          },
          {
            "name": "Mosaic-Z3",
            "value": 30.83461248153434,
            "unit": "iter/sec",
            "range": "stddev: 0.000815094109096019",
            "extra": "mean: 32.4310870000024 msec\nrounds: 30"
          },
          {
            "name": "Mosaic-Z4",
            "value": 38.40239236394631,
            "unit": "iter/sec",
            "range": "stddev: 0.0007915725238629571",
            "extra": "mean: 26.040044342103013 msec\nrounds: 38"
          },
          {
            "name": "Mosaic-Z5",
            "value": 34.90349132294438,
            "unit": "iter/sec",
            "range": "stddev: 0.004799649824335095",
            "extra": "mean: 28.650428999996162 msec\nrounds: 36"
          },
          {
            "name": "Mosaic-Z6",
            "value": 35.017252660511275,
            "unit": "iter/sec",
            "range": "stddev: 0.0008528778810357464",
            "extra": "mean: 28.557351705883352 msec\nrounds: 34"
          },
          {
            "name": "Search-Z0",
            "value": 47.33196208922457,
            "unit": "iter/sec",
            "range": "stddev: 0.00070732103512151",
            "extra": "mean: 21.12737262222342 msec\nrounds: 45"
          },
          {
            "name": "Search-Z1",
            "value": 73.2023160486739,
            "unit": "iter/sec",
            "range": "stddev: 0.0033421924901312692",
            "extra": "mean: 13.660769958905087 msec\nrounds: 73"
          },
          {
            "name": "Search-Z2",
            "value": 81.12738853563202,
            "unit": "iter/sec",
            "range": "stddev: 0.00039253822762246423",
            "extra": "mean: 12.326293475609527 msec\nrounds: 82"
          },
          {
            "name": "Search-Z3",
            "value": 82.1095781478837,
            "unit": "iter/sec",
            "range": "stddev: 0.003047868395166652",
            "extra": "mean: 12.178847127906893 msec\nrounds: 86"
          },
          {
            "name": "Search-Z4",
            "value": 83.49243496592354,
            "unit": "iter/sec",
            "range": "stddev: 0.004308696908000597",
            "extra": "mean: 11.977133022987513 msec\nrounds: 87"
          },
          {
            "name": "Search-Z5",
            "value": 89.3164280082445,
            "unit": "iter/sec",
            "range": "stddev: 0.00035435703560702023",
            "extra": "mean: 11.196148595504663 msec\nrounds: 89"
          },
          {
            "name": "Search-Z6",
            "value": 85.55797088002662,
            "unit": "iter/sec",
            "range": "stddev: 0.0030649801010555508",
            "extra": "mean: 11.687981724137039 msec\nrounds: 87"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "felix@developmentseed.org",
            "name": "Felix",
            "username": "pantierra"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5f4ec1cf0ca04294a8c2b628dee4f33b63444fec",
          "message": "feat: add metrics support. (#141)",
          "timestamp": "2026-11-26T15:26:34+01:00",
          "tree_id": "5d8a7e3bcd69054358698299ef81ba6df0da0afb",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/5f4ec1cf0ca04294a8c2b628dee4f33b63444fec"
        },
        "date": 1795703299056,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 4.308700308110502,
            "unit": "iter/sec",
            "range": "stddev: 0.05507655229978896",
            "extra": "mean: 232.08854840000015 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 10.985888295534677,
            "unit": "iter/sec",
            "range": "stddev: 0.023322885981394485",
            "extra": "mean: 91.02586637499854 msec\nrounds: 8"
          },
          {
            "name": "Mosaic-Z2",
            "value": 15.3424514262208,
            "unit": "iter/sec",
            "range": "stddev: 0.006599449873059207",
            "extra": "mean: 65.17863229411724 msec\nrounds: 17"
          },
          {
            "name": "Mosaic-Z3",
            "value": 23.471110145636924,
            "unit": "iter/sec",
            "range": "stddev: 0.006833755232287113",
            "extra": "mean: 42.605568879999964 msec\nrounds: 25"
          },
          {
            "name": "Mosaic-Z4",
            "value": 30.3870179487982,
            "unit": "iter/sec",
            "range": "stddev: 0.006535830468075935",
            "extra": "mean: 32.908790250000486 msec\nrounds: 32"
          },
          {
            "name": "Mosaic-Z5",
            "value": 23.15666896196341,
            "unit": "iter/sec",
            "range": "stddev: 0.03586820855859181",
            "extra": "mean: 43.18410396774148 msec\nrounds: 31"
          },
          {
            "name": "Mosaic-Z6",
            "value": 28.962217750844452,
            "unit": "iter/sec",
            "range": "stddev: 0.0056337390396108385",
            "extra": "mean: 34.527742612902735 msec\nrounds: 31"
          },
          {
            "name": "Search-Z0",
            "value": 24.040374414486998,
            "unit": "iter/sec",
            "range": "stddev: 0.03758160839849253",
            "extra": "mean: 41.596689916667394 msec\nrounds: 36"
          },
          {
            "name": "Search-Z1",
            "value": 49.47208846182789,
            "unit": "iter/sec",
            "range": "stddev: 0.01024177762534276",
            "extra": "mean: 20.213417931033753 msec\nrounds: 58"
          },
          {
            "name": "Search-Z2",
            "value": 53.287574766130696,
            "unit": "iter/sec",
            "range": "stddev: 0.008284462521503168",
            "extra": "mean: 18.766100810344906 msec\nrounds: 58"
          },
          {
            "name": "Search-Z3",
            "value": 58.46748231576306,
            "unit": "iter/sec",
            "range": "stddev: 0.006005949391118196",
            "extra": "mean: 17.103524222222173 msec\nrounds: 63"
          },
          {
            "name": "Search-Z4",
            "value": 57.71132978044925,
            "unit": "iter/sec",
            "range": "stddev: 0.0059802208139590335",
            "extra": "mean: 17.327620136363034 msec\nrounds: 66"
          },
          {
            "name": "Search-Z5",
            "value": 52.97712263982761,
            "unit": "iter/sec",
            "range": "stddev: 0.015455542737596398",
            "extra": "mean: 18.87607235294072 msec\nrounds: 68"
          },
          {
            "name": "Search-Z6",
            "value": 62.990245509864984,
            "unit": "iter/sec",
            "range": "stddev: 0.0007052426843046022",
            "extra": "mean: 15.875473923075734 msec\nrounds: 65"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e6e412dd2880911efd85a79a3e0af24eb5650322",
          "message": "Merge pull request #142 from developmentseed/release-please--branches--main--components--titiler.stacapi\n\nchore: release 2.3.0",
          "timestamp": "2026-11-26T15:37:08+01:00",
          "tree_id": "cb2771dbad8f8a698e486cc006b965c211ca16bc",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/e6e412dd2880911efd85a79a3e0af24eb5650322"
        },
        "date": 1795703927703,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 5.091016806457482,
            "unit": "iter/sec",
            "range": "stddev: 0.016482086002107238",
            "extra": "mean: 196.42441540000277 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 11.591485171257261,
            "unit": "iter/sec",
            "range": "stddev: 0.008438561598737002",
            "extra": "mean: 86.27022208333084 msec\nrounds: 12"
          },
          {
            "name": "Mosaic-Z2",
            "value": 15.443905277725554,
            "unit": "iter/sec",
            "range": "stddev: 0.00761855313635219",
            "extra": "mean: 64.75046188235049 msec\nrounds: 17"
          },
          {
            "name": "Mosaic-Z3",
            "value": 25.48593300643826,
            "unit": "iter/sec",
            "range": "stddev: 0.0010421061446829268",
            "extra": "mean: 39.23733142307876 msec\nrounds: 26"
          },
          {
            "name": "Mosaic-Z4",
            "value": 33.87887681043161,
            "unit": "iter/sec",
            "range": "stddev: 0.002216238822632722",
            "extra": "mean: 29.516917151518168 msec\nrounds: 33"
          },
          {
            "name": "Mosaic-Z5",
            "value": 32.963894173585125,
            "unit": "iter/sec",
            "range": "stddev: 0.000552891001240455",
            "extra": "mean: 30.336221647056718 msec\nrounds: 34"
          },
          {
            "name": "Mosaic-Z6",
            "value": 31.186455559046745,
            "unit": "iter/sec",
            "range": "stddev: 0.005617023296356834",
            "extra": "mean: 32.06520209090944 msec\nrounds: 33"
          },
          {
            "name": "Search-Z0",
            "value": 41.02900401529627,
            "unit": "iter/sec",
            "range": "stddev: 0.0016499473412908165",
            "extra": "mean: 24.373002075000016 msec\nrounds: 40"
          },
          {
            "name": "Search-Z1",
            "value": 65.0762688013492,
            "unit": "iter/sec",
            "range": "stddev: 0.004002536697466902",
            "extra": "mean: 15.36658475384605 msec\nrounds: 65"
          },
          {
            "name": "Search-Z2",
            "value": 72.38334445057008,
            "unit": "iter/sec",
            "range": "stddev: 0.0009486673936857863",
            "extra": "mean: 13.815332900000094 msec\nrounds: 70"
          },
          {
            "name": "Search-Z3",
            "value": 77.33253449316699,
            "unit": "iter/sec",
            "range": "stddev: 0.0010985360889523132",
            "extra": "mean: 12.93116805952298 msec\nrounds: 84"
          },
          {
            "name": "Search-Z4",
            "value": 76.82816838500739,
            "unit": "iter/sec",
            "range": "stddev: 0.0012829648539796521",
            "extra": "mean: 13.016059357145167 msec\nrounds: 84"
          },
          {
            "name": "Search-Z5",
            "value": 79.15310019390596,
            "unit": "iter/sec",
            "range": "stddev: 0.0008999444546046263",
            "extra": "mean: 12.63374394117529 msec\nrounds: 68"
          },
          {
            "name": "Search-Z6",
            "value": 79.2478160620182,
            "unit": "iter/sec",
            "range": "stddev: 0.0009470295171404275",
            "extra": "mean: 12.618644269230263 msec\nrounds: 78"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "85e361651384fa43b102955228eb69bcd7909ab9",
          "message": "Merge pull request #146 from developmentseed/dependabot/github_actions/minor-and-patch-6497a73be7\n\nchore(deps): bump the minor-and-patch group with 3 updates",
          "timestamp": "2026-12-10T19:54:07+01:00",
          "tree_id": "379caca49589cac070b4e58a08463a9b9b6db2dc",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/85e361651384fa43b102955228eb69bcd7909ab9"
        },
        "date": 1796928958551,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 5.5468668570261945,
            "unit": "iter/sec",
            "range": "stddev: 0.018266865027277573",
            "extra": "mean: 180.28195479999738 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 12.876328059072879,
            "unit": "iter/sec",
            "range": "stddev: 0.00391052304571733",
            "extra": "mean: 77.6618920714266 msec\nrounds: 14"
          },
          {
            "name": "Mosaic-Z2",
            "value": 14.266300443654245,
            "unit": "iter/sec",
            "range": "stddev: 0.05504256837260582",
            "extra": "mean: 70.09525727777641 msec\nrounds: 18"
          },
          {
            "name": "Mosaic-Z3",
            "value": 24.92937112137991,
            "unit": "iter/sec",
            "range": "stddev: 0.01808875265719522",
            "extra": "mean: 40.11332637037044 msec\nrounds: 27"
          },
          {
            "name": "Mosaic-Z4",
            "value": 33.79705900440494,
            "unit": "iter/sec",
            "range": "stddev: 0.010495797814631943",
            "extra": "mean: 29.588373351351812 msec\nrounds: 37"
          },
          {
            "name": "Mosaic-Z5",
            "value": 30.68260828513083,
            "unit": "iter/sec",
            "range": "stddev: 0.012819151964087967",
            "extra": "mean: 32.59175330555624 msec\nrounds: 36"
          },
          {
            "name": "Mosaic-Z6",
            "value": 31.46080042925669,
            "unit": "iter/sec",
            "range": "stddev: 0.0037905950587854395",
            "extra": "mean: 31.785586709677577 msec\nrounds: 31"
          },
          {
            "name": "Search-Z0",
            "value": 24.18231323870318,
            "unit": "iter/sec",
            "range": "stddev: 0.0600115289914596",
            "extra": "mean: 41.35253687804875 msec\nrounds: 41"
          },
          {
            "name": "Search-Z1",
            "value": 37.53952990193094,
            "unit": "iter/sec",
            "range": "stddev: 0.07332585136960923",
            "extra": "mean: 26.638586114754794 msec\nrounds: 61"
          },
          {
            "name": "Search-Z2",
            "value": 72.14115149666097,
            "unit": "iter/sec",
            "range": "stddev: 0.004796386268682547",
            "extra": "mean: 13.861713865854838 msec\nrounds: 82"
          },
          {
            "name": "Search-Z3",
            "value": 79.72452523877513,
            "unit": "iter/sec",
            "range": "stddev: 0.004290792318095776",
            "extra": "mean: 12.543191659091073 msec\nrounds: 88"
          },
          {
            "name": "Search-Z4",
            "value": 65.71258689729997,
            "unit": "iter/sec",
            "range": "stddev: 0.014761726136342143",
            "extra": "mean: 15.217784707865281 msec\nrounds: 89"
          },
          {
            "name": "Search-Z5",
            "value": 57.664768817379056,
            "unit": "iter/sec",
            "range": "stddev: 0.025054212096622886",
            "extra": "mean: 17.34161118666653 msec\nrounds: 75"
          },
          {
            "name": "Search-Z6",
            "value": 72.44306016220003,
            "unit": "iter/sec",
            "range": "stddev: 0.01457358534592211",
            "extra": "mean: 13.803944750000895 msec\nrounds: 76"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8477753f0659c39195edf8da8ef2d837d9faf4bc",
          "message": "Merge pull request #148 from developmentseed/dependabot/uv/all-8d874cc2f7\n\nchore(deps): bump the all group across 1 directory with 4 updates",
          "timestamp": "2026-12-10T19:54:41+01:00",
          "tree_id": "bb7338c3ca61bf49c7f16e47e10f10e7f1aef11d",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/8477753f0659c39195edf8da8ef2d837d9faf4bc"
        },
        "date": 1796928980815,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 4.335185387535506,
            "unit": "iter/sec",
            "range": "stddev: 0.018279173320676502",
            "extra": "mean: 230.6706428000041 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 10.123484981359145,
            "unit": "iter/sec",
            "range": "stddev: 0.0020011104736893113",
            "extra": "mean: 98.78021272727206 msec\nrounds: 11"
          },
          {
            "name": "Mosaic-Z2",
            "value": 13.643475785383522,
            "unit": "iter/sec",
            "range": "stddev: 0.0015421623881241935",
            "extra": "mean: 73.29510571428699 msec\nrounds: 14"
          },
          {
            "name": "Mosaic-Z3",
            "value": 20.927994868791203,
            "unit": "iter/sec",
            "range": "stddev: 0.000851020148266848",
            "extra": "mean: 47.782886333331746 msec\nrounds: 21"
          },
          {
            "name": "Mosaic-Z4",
            "value": 27.984998975190095,
            "unit": "iter/sec",
            "range": "stddev: 0.0004248142857631207",
            "extra": "mean: 35.73342993103352 msec\nrounds: 29"
          },
          {
            "name": "Mosaic-Z5",
            "value": 26.23415624569824,
            "unit": "iter/sec",
            "range": "stddev: 0.000411524478327339",
            "extra": "mean: 38.11824518518584 msec\nrounds: 27"
          },
          {
            "name": "Mosaic-Z6",
            "value": 26.14921894898018,
            "unit": "iter/sec",
            "range": "stddev: 0.0005823447533108897",
            "extra": "mean: 38.24205999999859 msec\nrounds: 27"
          },
          {
            "name": "Search-Z0",
            "value": 30.924288571641192,
            "unit": "iter/sec",
            "range": "stddev: 0.001901967999103305",
            "extra": "mean: 32.33704140625049 msec\nrounds: 32"
          },
          {
            "name": "Search-Z1",
            "value": 50.367867352454326,
            "unit": "iter/sec",
            "range": "stddev: 0.0006483226117527037",
            "extra": "mean: 19.853927763158946 msec\nrounds: 38"
          },
          {
            "name": "Search-Z2",
            "value": 53.44215010168378,
            "unit": "iter/sec",
            "range": "stddev: 0.0007932282014738922",
            "extra": "mean: 18.71182200000021 msec\nrounds: 54"
          },
          {
            "name": "Search-Z3",
            "value": 56.39889017458007,
            "unit": "iter/sec",
            "range": "stddev: 0.001243934400999115",
            "extra": "mean: 17.730845357143515 msec\nrounds: 56"
          },
          {
            "name": "Search-Z4",
            "value": 60.596870652626016,
            "unit": "iter/sec",
            "range": "stddev: 0.0006772800606866842",
            "extra": "mean: 16.502502344263615 msec\nrounds: 61"
          },
          {
            "name": "Search-Z5",
            "value": 60.004242673753204,
            "unit": "iter/sec",
            "range": "stddev: 0.0008714766584654123",
            "extra": "mean: 16.665488229508405 msec\nrounds: 61"
          },
          {
            "name": "Search-Z6",
            "value": 56.838390530317106,
            "unit": "iter/sec",
            "range": "stddev: 0.005743054810857252",
            "extra": "mean: 17.593742374999316 msec\nrounds: 56"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "df212a4a3fbf05b5cdd743b80367e597b7daa5a4",
          "message": "fix: remove orjson",
          "timestamp": "2026-12-10T19:56:17+01:00",
          "tree_id": "69bc74c2468e6a061297f61d8dbeb06954392de6",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/df212a4a3fbf05b5cdd743b80367e597b7daa5a4"
        },
        "date": 1796929086985,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 5.921574889551293,
            "unit": "iter/sec",
            "range": "stddev: 0.017569319081942106",
            "extra": "mean: 168.87399359999904 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 13.285093009694819,
            "unit": "iter/sec",
            "range": "stddev: 0.009039054870734352",
            "extra": "mean: 75.27233714285993 msec\nrounds: 14"
          },
          {
            "name": "Mosaic-Z2",
            "value": 18.502191812976292,
            "unit": "iter/sec",
            "range": "stddev: 0.0013969373564135237",
            "extra": "mean: 54.04765068421039 msec\nrounds: 19"
          },
          {
            "name": "Mosaic-Z3",
            "value": 26.708638044950007,
            "unit": "iter/sec",
            "range": "stddev: 0.005323715402125611",
            "extra": "mean: 37.44107050000167 msec\nrounds: 28"
          },
          {
            "name": "Mosaic-Z4",
            "value": 35.916241038906335,
            "unit": "iter/sec",
            "range": "stddev: 0.00027754723527776293",
            "extra": "mean: 27.842557324324336 msec\nrounds: 37"
          },
          {
            "name": "Mosaic-Z5",
            "value": 33.432851986075065,
            "unit": "iter/sec",
            "range": "stddev: 0.00036087829035671374",
            "extra": "mean: 29.91069982353 msec\nrounds: 34"
          },
          {
            "name": "Mosaic-Z6",
            "value": 33.6835539910935,
            "unit": "iter/sec",
            "range": "stddev: 0.0004604115051250529",
            "extra": "mean: 29.688078647057758 msec\nrounds: 34"
          },
          {
            "name": "Search-Z0",
            "value": 44.34696847846283,
            "unit": "iter/sec",
            "range": "stddev: 0.000545724998126905",
            "extra": "mean: 22.549455674420035 msec\nrounds: 43"
          },
          {
            "name": "Search-Z1",
            "value": 67.09309239832226,
            "unit": "iter/sec",
            "range": "stddev: 0.00046729791940831693",
            "extra": "mean: 14.90466401612763 msec\nrounds: 62"
          },
          {
            "name": "Search-Z2",
            "value": 68.95671945097644,
            "unit": "iter/sec",
            "range": "stddev: 0.0037619224705671014",
            "extra": "mean: 14.501849971429287 msec\nrounds: 70"
          },
          {
            "name": "Search-Z3",
            "value": 68.96598630386745,
            "unit": "iter/sec",
            "range": "stddev: 0.00580540696670747",
            "extra": "mean: 14.49990138028262 msec\nrounds: 71"
          },
          {
            "name": "Search-Z4",
            "value": 79.54472246171827,
            "unit": "iter/sec",
            "range": "stddev: 0.00042757530462908836",
            "extra": "mean: 12.571544271604699 msec\nrounds: 81"
          },
          {
            "name": "Search-Z5",
            "value": 76.95304248394986,
            "unit": "iter/sec",
            "range": "stddev: 0.0007292766451450098",
            "extra": "mean: 12.994937792207118 msec\nrounds: 77"
          },
          {
            "name": "Search-Z6",
            "value": 79.70637768727721,
            "unit": "iter/sec",
            "range": "stddev: 0.00036529274451656735",
            "extra": "mean: 12.546047493507169 msec\nrounds: 77"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "859f0abb7752f452a59a49ad54d6892a32597fbe",
          "message": "Merge pull request #149 from developmentseed/release-please--branches--main--components--titiler.stacapi\n\nchore: release 2.3.1",
          "timestamp": "2026-12-10T20:05:57+01:00",
          "tree_id": "23db9cd6baf9ad82128756836ef2b9eb993ca1c1",
          "url": "https://github.com/developmentseed/titiler-stacapi/commit/859f0abb7752f452a59a49ad54d6892a32597fbe"
        },
        "date": 1796929664017,
        "tool": "pytest",
        "benches": [
          {
            "name": "Mosaic-Z0",
            "value": 4.350237556032431,
            "unit": "iter/sec",
            "range": "stddev: 0.021804111072215145",
            "extra": "mean: 229.87250399999652 msec\nrounds: 5"
          },
          {
            "name": "Mosaic-Z1",
            "value": 10.186179079916219,
            "unit": "iter/sec",
            "range": "stddev: 0.002499710778067998",
            "extra": "mean: 98.17223829999904 msec\nrounds: 10"
          },
          {
            "name": "Mosaic-Z2",
            "value": 13.6761961170351,
            "unit": "iter/sec",
            "range": "stddev: 0.001652722352471155",
            "extra": "mean: 73.1197470000008 msec\nrounds: 14"
          },
          {
            "name": "Mosaic-Z3",
            "value": 20.41621445061047,
            "unit": "iter/sec",
            "range": "stddev: 0.008094831557936416",
            "extra": "mean: 48.98067672727147 msec\nrounds: 22"
          },
          {
            "name": "Mosaic-Z4",
            "value": 29.514459849860987,
            "unit": "iter/sec",
            "range": "stddev: 0.0016148654472955232",
            "extra": "mean: 33.8816974827581 msec\nrounds: 29"
          },
          {
            "name": "Mosaic-Z5",
            "value": 27.338460951835458,
            "unit": "iter/sec",
            "range": "stddev: 0.0009226175223173496",
            "extra": "mean: 36.57850388000213 msec\nrounds: 25"
          },
          {
            "name": "Mosaic-Z6",
            "value": 27.964245437782132,
            "unit": "iter/sec",
            "range": "stddev: 0.0008634777485359586",
            "extra": "mean: 35.75994933333381 msec\nrounds: 27"
          },
          {
            "name": "Search-Z0",
            "value": 35.348307679079504,
            "unit": "iter/sec",
            "range": "stddev: 0.0012882342330409295",
            "extra": "mean: 28.2898974705892 msec\nrounds: 34"
          },
          {
            "name": "Search-Z1",
            "value": 53.76239938768638,
            "unit": "iter/sec",
            "range": "stddev: 0.004778813001235609",
            "extra": "mean: 18.60036031481582 msec\nrounds: 54"
          },
          {
            "name": "Search-Z2",
            "value": 59.254759295677275,
            "unit": "iter/sec",
            "range": "stddev: 0.0016093978904122071",
            "extra": "mean: 16.876281532257472 msec\nrounds: 62"
          },
          {
            "name": "Search-Z3",
            "value": 63.871231382030096,
            "unit": "iter/sec",
            "range": "stddev: 0.0015749284906266198",
            "extra": "mean: 15.656501031250603 msec\nrounds: 64"
          },
          {
            "name": "Search-Z4",
            "value": 66.06342835845443,
            "unit": "iter/sec",
            "range": "stddev: 0.0018690172996176605",
            "extra": "mean: 15.13696798437536 msec\nrounds: 64"
          },
          {
            "name": "Search-Z5",
            "value": 60.67579709932584,
            "unit": "iter/sec",
            "range": "stddev: 0.006574647362942717",
            "extra": "mean: 16.481036060605966 msec\nrounds: 66"
          },
          {
            "name": "Search-Z6",
            "value": 65.52621171606937,
            "unit": "iter/sec",
            "range": "stddev: 0.0014258021758707326",
            "extra": "mean: 15.261068415385964 msec\nrounds: 65"
          }
        ]
      }
    ]
  }
}