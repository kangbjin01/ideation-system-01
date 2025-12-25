import { Header } from '@/components/layout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  User,
  Users,
  Building2,
  Bell,
  Plug,
  Shield,
  Plus,
  Crown,
  Trash2,
} from 'lucide-react'

const teamMembers = [
  { id: '1', name: 'PM Kim', email: 'pm@startup.io', role: 'owner', avatar: null },
  { id: '2', name: 'Designer Lee', email: 'designer@startup.io', role: 'admin', avatar: null },
  { id: '3', name: 'Dev Park', email: 'dev@startup.io', role: 'member', avatar: null },
]

const integrations = [
  { id: 'jira', name: 'Jira', description: '이슈 트래킹 연동', connected: false, icon: '🎫' },
  { id: 'linear', name: 'Linear', description: '프로젝트 관리 연동', connected: true, icon: '📊' },
  { id: 'notion', name: 'Notion', description: '문서 연동', connected: false, icon: '📝' },
  { id: 'slack', name: 'Slack', description: '알림 연동', connected: true, icon: '💬' },
  { id: 'figma', name: 'Figma', description: '디자인 파일 연동', connected: false, icon: '🎨' },
]

export function Settings() {
  return (
    <div className="min-h-screen">
      <Header title="설정" showStageBar={false} />

      <div className="p-6 animate-fade-in">
        <Tabs defaultValue="workspace" className="space-y-6">
          <TabsList>
            <TabsTrigger value="workspace" className="gap-2">
              <Building2 className="h-4 w-4" />
              워크스페이스
            </TabsTrigger>
            <TabsTrigger value="team" className="gap-2">
              <Users className="h-4 w-4" />
              팀 관리
            </TabsTrigger>
            <TabsTrigger value="integrations" className="gap-2">
              <Plug className="h-4 w-4" />
              연동
            </TabsTrigger>
            <TabsTrigger value="profile" className="gap-2">
              <User className="h-4 w-4" />
              프로필
            </TabsTrigger>
          </TabsList>

          {/* Workspace Settings */}
          <TabsContent value="workspace">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>워크스페이스 정보</CardTitle>
                  <CardDescription>워크스페이스의 기본 정보를 관리합니다.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">워크스페이스 이름</label>
                    <Input defaultValue="My Startup" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">URL 슬러그</label>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">ideationops.app/</span>
                      <Input defaultValue="my-startup" className="max-w-xs" />
                    </div>
                  </div>
                  <Button variant="gradient">저장</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-destructive flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    위험 영역
                  </CardTitle>
                  <CardDescription>되돌릴 수 없는 작업입니다.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="destructive" className="gap-2">
                    <Trash2 className="h-4 w-4" />
                    워크스페이스 삭제
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Team Management */}
          <TabsContent value="team">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>팀 멤버</CardTitle>
                    <CardDescription>팀원을 초대하고 권한을 관리하세요.</CardDescription>
                  </div>
                  <Button variant="gradient" className="gap-2">
                    <Plus className="h-4 w-4" />
                    초대
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {teamMembers.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center justify-between p-4 rounded-lg bg-muted/30"
                    >
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarImage src={member.avatar || undefined} />
                          <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-medium">{member.name}</p>
                            {member.role === 'owner' && (
                              <Crown className="h-4 w-4 text-warning" />
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{member.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={member.role === 'owner' ? 'default' : member.role === 'admin' ? 'secondary' : 'outline'}>
                          {member.role === 'owner' ? '소유자' : member.role === 'admin' ? '관리자' : '멤버'}
                        </Badge>
                        {member.role !== 'owner' && (
                          <Button variant="ghost" size="sm">
                            <Trash2 className="h-4 w-4 text-muted-foreground" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Integrations */}
          <TabsContent value="integrations">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {integrations.map((integration) => (
                <Card key={integration.id} className={integration.connected ? 'border-accent/30' : ''}>
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="text-3xl">{integration.icon}</div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-medium">{integration.name}</p>
                          {integration.connected && (
                            <Badge variant="validated" className="text-xs">연결됨</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{integration.description}</p>
                      </div>
                    </div>
                    <Button variant={integration.connected ? 'outline' : 'default'} size="sm">
                      {integration.connected ? '설정' : '연결'}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Profile Settings */}
          <TabsContent value="profile">
            <div className="grid gap-6 max-w-2xl">
              <Card>
                <CardHeader>
                  <CardTitle>프로필</CardTitle>
                  <CardDescription>개인 정보를 관리합니다.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-20 w-20">
                      <AvatarFallback className="text-2xl">PM</AvatarFallback>
                    </Avatar>
                    <Button variant="outline">이미지 변경</Button>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">이름</label>
                      <Input defaultValue="Product Manager" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">이메일</label>
                      <Input defaultValue="pm@startup.io" disabled />
                    </div>
                  </div>
                  <Button variant="gradient">저장</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="h-5 w-5" />
                    알림 설정
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { label: '아이디어 상태 변경', checked: true },
                    { label: '새 코멘트', checked: true },
                    { label: '실험 결과', checked: true },
                    { label: '주간 리포트', checked: false },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between">
                      <span className="text-sm">{item.label}</span>
                      <input type="checkbox" defaultChecked={item.checked} className="rounded" />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

