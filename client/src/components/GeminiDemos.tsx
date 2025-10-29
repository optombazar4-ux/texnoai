import { useState } from 'react';
import {
  MessageSquare,
  Image as ImageIcon,
  FileText,
  Languages,
  Code2,
  Braces,
  Send,
  Loader2,
  Copy,
  Download,
  Check,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import type { ChatMessage } from '@shared/schema';

export default function GeminiDemos() {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  // AI Chat Demo State
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);

  // Image Generation State
  const [imagePrompt, setImagePrompt] = useState('');
  const [generatedImage, setGeneratedImage] = useState('');
  const [isImageLoading, setIsImageLoading] = useState(false);

  // Summarization State
  const [textToSummarize, setTextToSummarize] = useState('');
  const [summary, setSummary] = useState('');
  const [isSummarizeLoading, setIsSummarizeLoading] = useState(false);

  // Translation State
  const [textToTranslate, setTextToTranslate] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [targetLanguage, setTargetLanguage] = useState('en');
  const [isTranslateLoading, setIsTranslateLoading] = useState(false);

  // Code Generation State
  const [codeTask, setCodeTask] = useState('');
  const [programmingLanguage, setProgrammingLanguage] = useState('javascript');
  const [generatedCode, setGeneratedCode] = useState('');
  const [isCodeLoading, setIsCodeLoading] = useState(false);

  // JSON Generation State
  const [jsonDescription, setJsonDescription] = useState('');
  const [generatedJson, setGeneratedJson] = useState('');
  const [isJsonLoading, setIsJsonLoading] = useState(false);

  const handleSendChat = async () => {
    if (!chatInput.trim()) return;
    
    const userMessage: ChatMessage = { role: 'user', content: chatInput };
    setChatMessages([...chatMessages, userMessage]);
    setChatInput('');
    setIsChatLoading(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: chatInput }),
      });
      const data = await response.json();
      
      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: data.response || 'Javob olinmadi',
      };
      setChatMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage: ChatMessage = {
        role: 'assistant',
        content: 'Xatolik yuz berdi. Iltimos qaytadan urinib ko\'ring.',
      };
      setChatMessages(prev => [...prev, errorMessage]);
    }
    setIsChatLoading(false);
  };

  const handleGenerateImage = async () => {
    if (!imagePrompt.trim()) return;
    setIsImageLoading(true);

    try {
      const response = await fetch('/api/ai/image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: imagePrompt }),
      });
      const data = await response.json();
      setGeneratedImage(data.imageUrl || '');
    } catch (error) {
      console.error('Image generation error:', error);
      toast({ title: 'Xatolik', description: 'Rasm yaratishda xatolik', variant: 'destructive' });
    }
    setIsImageLoading(false);
  };

  const handleSummarize = async () => {
    if (!textToSummarize.trim()) return;
    setIsSummarizeLoading(true);

    try {
      const response = await fetch('/api/ai/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: textToSummarize }),
      });
      const data = await response.json();
      setSummary(data.summary || '');
    } catch (error) {
      console.error('Summarization error:', error);
      toast({ title: 'Xatolik', description: 'Xulosalashda xatolik', variant: 'destructive' });
    }
    setIsSummarizeLoading(false);
  };

  const handleTranslate = async () => {
    if (!textToTranslate.trim()) return;
    setIsTranslateLoading(true);

    try {
      const response = await fetch('/api/ai/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: textToTranslate, targetLang: targetLanguage }),
      });
      const data = await response.json();
      setTranslatedText(data.translation || '');
    } catch (error) {
      console.error('Translation error:', error);
      toast({ title: 'Xatolik', description: 'Tarjima qilishda xatolik', variant: 'destructive' });
    }
    setIsTranslateLoading(false);
  };

  const handleGenerateCode = async () => {
    if (!codeTask.trim()) return;
    setIsCodeLoading(true);

    try {
      const response = await fetch('/api/ai/code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ task: codeTask, language: programmingLanguage }),
      });
      const data = await response.json();
      setGeneratedCode(data.code || '');
    } catch (error) {
      console.error('Code generation error:', error);
      toast({ title: 'Xatolik', description: 'Kod yaratishda xatolik', variant: 'destructive' });
    }
    setIsCodeLoading(false);
  };

  const handleGenerateJson = async () => {
    if (!jsonDescription.trim()) return;
    setIsJsonLoading(true);

    try {
      const response = await fetch('/api/ai/json', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description: jsonDescription }),
      });
      const data = await response.json();
      setGeneratedJson(data.json || '');
    } catch (error) {
      console.error('JSON generation error:', error);
      toast({ title: 'Xatolik', description: 'JSON yaratishda xatolik', variant: 'destructive' });
    }
    setIsJsonLoading(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast({ title: 'Nusxalandi!', description: 'Matn clipboardga ko\'chirildi' });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="demos"
      className="py-16 sm:py-20 lg:py-24 bg-card/30"
      data-testid="section-demos"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16 space-y-4">
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold"
              data-testid="text-demos-title"
            >
              AI <span className="text-brand-primary">Demolar</span>
            </h2>
            <p
              className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto"
              data-testid="text-demos-description"
            >
              Google Gemini AI quvvati bilan ishlaydigan interaktiv demolarni sinab ko'ring
            </p>
          </div>

          {/* Demos Tabs */}
          <Tabs defaultValue="chat" className="w-full">
            <TabsList className="grid grid-cols-3 sm:grid-cols-6 w-full max-w-4xl mx-auto mb-8">
              <TabsTrigger value="chat" data-testid="tab-chat">
                <MessageSquare className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Chat</span>
              </TabsTrigger>
              <TabsTrigger value="image" data-testid="tab-image">
                <ImageIcon className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Rasm</span>
              </TabsTrigger>
              <TabsTrigger value="summarize" data-testid="tab-summarize">
                <FileText className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Xulosalash</span>
              </TabsTrigger>
              <TabsTrigger value="translate" data-testid="tab-translate">
                <Languages className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Tarjima</span>
              </TabsTrigger>
              <TabsTrigger value="code" data-testid="tab-code">
                <Code2 className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Kod</span>
              </TabsTrigger>
              <TabsTrigger value="json" data-testid="tab-json">
                <Braces className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">JSON</span>
              </TabsTrigger>
            </TabsList>

            {/* AI Chat Demo */}
            <TabsContent value="chat">
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-brand-primary" />
                    AI Chat
                  </CardTitle>
                  <CardDescription>
                    Gemini AI bilan suhbatlashing
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Chat Messages */}
                  <div className="h-[400px] overflow-y-auto border border-border rounded-md p-4 space-y-4 bg-background/50">
                    {chatMessages.length === 0 ? (
                      <div className="flex items-center justify-center h-full text-muted-foreground">
                        Suhbatni boshlang...
                      </div>
                    ) : (
                      chatMessages.map((msg, idx) => (
                        <div
                          key={idx}
                          className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-[80%] rounded-lg px-4 py-2 ${
                              msg.role === 'user'
                                ? 'bg-brand-primary text-white'
                                : 'bg-card border border-border'
                            }`}
                            data-testid={`chat-message-${idx}`}
                          >
                            {msg.content}
                          </div>
                        </div>
                      ))
                    )}
                    {isChatLoading && (
                      <div className="flex justify-start">
                        <div className="bg-card border border-border rounded-lg px-4 py-2">
                          <Loader2 className="w-5 h-5 animate-spin" />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Chat Input */}
                  <div className="flex gap-2">
                    <Input
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Xabaringizni yozing..."
                      onKeyPress={(e) => e.key === 'Enter' && handleSendChat()}
                      data-testid="input-chat"
                    />
                    <Button onClick={handleSendChat} disabled={isChatLoading} data-testid="button-send-chat">
                      <Send className="w-5 h-5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Image Generation Demo */}
            <TabsContent value="image">
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ImageIcon className="w-5 h-5 text-brand-primary" />
                    Rasm Generatsiya
                  </CardTitle>
                  <CardDescription>
                    AI yordamida rasm yarating
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      value={imagePrompt}
                      onChange={(e) => setImagePrompt(e.target.value)}
                      placeholder="Masalan: Tog'lar va ko'l manzarasi"
                      data-testid="input-image-prompt"
                    />
                    <Button onClick={handleGenerateImage} disabled={isImageLoading} data-testid="button-generate-image">
                      {isImageLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Yaratish'}
                    </Button>
                  </div>

                  {generatedImage && (
                    <div className="space-y-4">
                      <img
                        src={generatedImage}
                        alt="Generated"
                        className="w-full rounded-lg border border-border"
                        data-testid="img-generated"
                      />
                      <Button variant="outline" className="w-full" data-testid="button-download-image">
                        <Download className="w-4 h-4 mr-2" />
                        Yuklab olish
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Summarization Demo */}
            <TabsContent value="summarize">
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-brand-primary" />
                    Matn Xulosalash
                  </CardTitle>
                  <CardDescription>
                    Uzun matnlarni qisqacha xulosalang
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    value={textToSummarize}
                    onChange={(e) => setTextToSummarize(e.target.value)}
                    placeholder="Xulosalanadigan matnni kiriting..."
                    rows={8}
                    data-testid="input-text-summarize"
                  />
                  <Button onClick={handleSummarize} disabled={isSummarizeLoading} className="w-full" data-testid="button-summarize">
                    {isSummarizeLoading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
                    Xulosalash
                  </Button>

                  {summary && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold">Xulosa:</h4>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(summary)}
                          data-testid="button-copy-summary"
                        >
                          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </Button>
                      </div>
                      <div className="p-4 bg-background/50 border border-border rounded-md" data-testid="text-summary">
                        {summary}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Translation Demo */}
            <TabsContent value="translate">
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Languages className="w-5 h-5 text-brand-primary" />
                    Tarjima
                  </CardTitle>
                  <CardDescription>
                    Matnlarni turli tillarga tarjima qiling
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Select value={targetLanguage} onValueChange={setTargetLanguage}>
                    <SelectTrigger data-testid="select-language">
                      <SelectValue placeholder="Tilni tanlang" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="ru">Русский</SelectItem>
                      <SelectItem value="uz">O'zbek</SelectItem>
                      <SelectItem value="tr">Türkçe</SelectItem>
                      <SelectItem value="ar">العربية</SelectItem>
                    </SelectContent>
                  </Select>

                  <Textarea
                    value={textToTranslate}
                    onChange={(e) => setTextToTranslate(e.target.value)}
                    placeholder="Tarjima qilinadigan matnni kiriting..."
                    rows={6}
                    data-testid="input-text-translate"
                  />
                  <Button onClick={handleTranslate} disabled={isTranslateLoading} className="w-full" data-testid="button-translate">
                    {isTranslateLoading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
                    Tarjima qilish
                  </Button>

                  {translatedText && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold">Tarjima:</h4>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(translatedText)}
                          data-testid="button-copy-translation"
                        >
                          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </Button>
                      </div>
                      <div className="p-4 bg-background/50 border border-border rounded-md" data-testid="text-translation">
                        {translatedText}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Code Generation Demo */}
            <TabsContent value="code">
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Code2 className="w-5 h-5 text-brand-primary" />
                    Kod Yaratish
                  </CardTitle>
                  <CardDescription>
                    AI yordamida kod yaratish
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Select value={programmingLanguage} onValueChange={setProgrammingLanguage}>
                    <SelectTrigger data-testid="select-programming-language">
                      <SelectValue placeholder="Dasturlash tilini tanlang" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="javascript">JavaScript</SelectItem>
                      <SelectItem value="python">Python</SelectItem>
                      <SelectItem value="typescript">TypeScript</SelectItem>
                      <SelectItem value="java">Java</SelectItem>
                      <SelectItem value="cpp">C++</SelectItem>
                    </SelectContent>
                  </Select>

                  <Textarea
                    value={codeTask}
                    onChange={(e) => setCodeTask(e.target.value)}
                    placeholder="Kod vazifasini kiriting, masalan: Array ni tartiblash funksiyasi"
                    rows={4}
                    data-testid="input-code-task"
                  />
                  <Button onClick={handleGenerateCode} disabled={isCodeLoading} className="w-full" data-testid="button-generate-code">
                    {isCodeLoading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
                    Kod yaratish
                  </Button>

                  {generatedCode && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold">Yaratilgan kod:</h4>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(generatedCode)}
                          data-testid="button-copy-code"
                        >
                          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </Button>
                      </div>
                      <pre className="p-4 bg-background/50 border border-border rounded-md overflow-x-auto">
                        <code className="text-sm" data-testid="text-generated-code">{generatedCode}</code>
                      </pre>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* JSON Generation Demo */}
            <TabsContent value="json">
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Braces className="w-5 h-5 text-brand-primary" />
                    JSON Yaratish
                  </CardTitle>
                  <CardDescription>
                    Tavsifga asosan JSON ma'lumot yaratish
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    value={jsonDescription}
                    onChange={(e) => setJsonDescription(e.target.value)}
                    placeholder="JSON uchun tavsif kiriting, masalan: Foydalanuvchi ma'lumotlari: ism, email, yosh"
                    rows={4}
                    data-testid="input-json-description"
                  />
                  <Button onClick={handleGenerateJson} disabled={isJsonLoading} className="w-full" data-testid="button-generate-json">
                    {isJsonLoading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
                    JSON yaratish
                  </Button>

                  {generatedJson && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold">Yaratilgan JSON:</h4>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(generatedJson)}
                          data-testid="button-copy-json"
                        >
                          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </Button>
                      </div>
                      <pre className="p-4 bg-background/50 border border-border rounded-md overflow-x-auto">
                        <code className="text-sm" data-testid="text-generated-json">{generatedJson}</code>
                      </pre>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
